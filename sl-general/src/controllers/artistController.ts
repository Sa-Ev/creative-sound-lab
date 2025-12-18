import {HTTP_STATUS} from 'src/constants/httpStatus';
import * as artistService from 'src/services/artistService';
import {
  ArtistCreateData,
  ArtistLinks,
  ArtistLinksUpdate,
  ArtistUpdateData,
} from 'src/services/artistService';
import {AuditEvent, logError, logSuccess} from 'src/utils/auditLogger';
import {parseCreateLinks, parseUpdateLinks} from 'src/utils/parseArtistLinks';
import {Request, Response} from 'express';

export type ArtistWithLinks = {
  id: number;
  name: string;
  photoUrl: string;
  photos?: string[] | null;
  genre?: string | null;
  languages?: string | null;
  country?: string | null;
  description: string;
  createdAt: Date;
  updatedAt: Date;
  links: {
    id: number;
    url: string;
    artistId: number;
  }[];
};

export const getArtists = async (
  _req: Request,
  res: Response<ArtistWithLinks[] | string>,
) => {
  try {
    const artists = await artistService.getAllArtists();
    res.status(HTTP_STATUS.OK).json(artists);
  } catch (err) {
    logError(AuditEvent.ARTIST_OPERATION_ERROR, _req, {
      details: {operation: 'getArtists'},
      error: err,
    });
    res.status(HTTP_STATUS.SERVER_ERROR).send('Server error');
  }
};

export const getArtist = async (
  req: Request<{ id: string }>,
  res: Response<ArtistWithLinks | string>,
) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(HTTP_STATUS.BAD_REQUEST).send('Invalid ID');
    }

    const artist = await artistService.getArtistById(id);
    if (!artist) {
      return res.status(HTTP_STATUS.NOT_FOUND).send('Artist not found');
    }

    res.status(HTTP_STATUS.OK).json(artist);
  } catch (err) {
    logError(AuditEvent.ARTIST_OPERATION_ERROR, req, {
      details: {operation: 'getArtist', artistId: req.params.id},
      error: err,
    });
    res.status(HTTP_STATUS.SERVER_ERROR).send('Server error');
  }
};

export const createArtist = async (
  req: Request<Record<string, never>, ArtistWithLinks, ArtistCreateData>,
  res: Response<ArtistWithLinks | string>,
) => {
  try {
    if (!req.file) {
      return res.status(HTTP_STATUS.BAD_REQUEST).send('Photo is required');
    }
    if (!req.body?.name) {
      return res.status(HTTP_STATUS.BAD_REQUEST).send('Name is required');
    }
    if (!req.body?.description) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .send('Description is required');
    }
    const rawLinks = req.body.links as string | string[] | undefined | null;

    const links: ArtistLinks | undefined = parseCreateLinks(rawLinks);

    const artistData: ArtistCreateData = {
      name: req.body.name,
      description: req.body.description,
      photoUrl: req.file.path,
      ...(links ? {links} : {}),
    };

    const artist = await artistService.createArtist(artistData);

    logSuccess(AuditEvent.ARTIST_CREATED, req, {details: {artistId: artist.id, artistName: artist.name}});

    res.status(HTTP_STATUS.CREATED).json(artist);
  } catch (err) {
    logError(AuditEvent.ARTIST_OPERATION_ERROR, req, {
      details: {operation: 'createArtist', artistData: req.body},
      error: err,
    });
    res.status(HTTP_STATUS.SERVER_ERROR).send('Server error');
  }
};

export const updateArtist = async (
  req: Request<{ id: string }, ArtistWithLinks, ArtistUpdateData>,
  res: Response<ArtistWithLinks | string>,
) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(HTTP_STATUS.BAD_REQUEST).send('Invalid ID');
    }

    const rawLinks = req.body.links as
      | string
      | ArtistLinksUpdate
      | undefined
      | null;

    const links: ArtistLinksUpdate | undefined = parseUpdateLinks(rawLinks);

    const artistData: ArtistUpdateData = {
      ...req.body,
      photoUrl: req.file?.path ?? req.body.photoUrl,
      ...(links ? {links} : {}),
    };

    const artist = await artistService.updateArtist(id, artistData);

    if (!artist) {
      return res.status(HTTP_STATUS.NOT_FOUND).send('Artist not found');
    }

    logSuccess(AuditEvent.ARTIST_UPDATED, req, {details: {artistId: artist.id, artistName: artist.name}});

    res.status(HTTP_STATUS.OK).json(artist);
  } catch (err) {
    logError(AuditEvent.ARTIST_OPERATION_ERROR, req, {
      details: {
        operation: 'updateArtist',
        artistId: req.params.id,
        artistData: req.body,
      },
      error: err,
    });
    res.status(HTTP_STATUS.SERVER_ERROR).send('Server error');
  }
};

export const deleteArtist = async (
  req: Request<{ id: string }>,
  res: Response<{ message: string } | string>,
) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(HTTP_STATUS.BAD_REQUEST).send('Invalid ID');
    }

    await artistService.deleteArtist(id);

    logSuccess(AuditEvent.ARTIST_DELETED, req, {details: {artistId: id}});

    res
      .status(HTTP_STATUS.OK)
      .json({message: `Artist with ID ${id} was deleted successfully.`});
  } catch (err) {
    logError(AuditEvent.ARTIST_OPERATION_ERROR, req, {
      details: {operation: 'deleteArtist', artistId: req.params.id},
      error: err,
    });
    res.status(HTTP_STATUS.SERVER_ERROR).send('Server error');
  }
};
