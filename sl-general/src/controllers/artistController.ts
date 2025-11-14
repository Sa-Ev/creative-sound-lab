import {HTTP_STATUS} from 'src/constants/httpStatus';
import * as artistService from 'src/services/artistService';
import {
  ArtistCreateData,
  ArtistLinks,
  ArtistLinksUpdate,
  ArtistUpdateData,
} from 'src/services/artistService';
import {AuditEvent, logError, logSuccess} from 'src/utils/auditLogger';
import {Request, Response} from 'express';

export type ArtistWithLinks = {
  id: number;
  name: string;
  photoUrl: string;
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

    const rawLinks = req.body.links as string | string[] | undefined;

    let links: ArtistLinks | undefined = undefined;

    if (rawLinks) {
      if (typeof rawLinks === 'string') {
        const trimmed = rawLinks.trim();
        if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
          try {
            links = {urls: JSON.parse(trimmed)};
          } catch {
            links = {urls: [trimmed.replace(/^\[|\]$/g, '')]};
          }
        } else {
          links = {urls: [trimmed.replace(/^"(.*)"$/, '$1')]};
        }
      } else if (Array.isArray(rawLinks)) {
        links = {urls: rawLinks};
      }
    }

    const artistData: ArtistCreateData = {
      name: req.body.name,
      description: req.body.description,
      photoUrl: req.file.path,
      links,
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

    let links: ArtistLinksUpdate | undefined = undefined;

    const rawLinks = req.body.links as string | ArtistLinksUpdate | undefined;

    if (rawLinks) {
      if (typeof rawLinks === 'string') {
        const trimmed = rawLinks.trim();

        if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
          try {
            const parsed = JSON.parse(trimmed);
            links = {
              deleteIds: parsed.deleteIds,
              newUrls: parsed.newUrls,
              update: parsed.update,
            };
          } catch {
            links = {newUrls: [trimmed]};
          }
        } else {
          links = {newUrls: [trimmed.replace(/^"(.*)"$/, '$1')]};
        }
      } else if (typeof rawLinks === 'object') {
        links = rawLinks;
      }
    }

    const artistData: ArtistUpdateData = {
      ...req.body,
      photoUrl: req.file?.path ?? req.body.photoUrl,
      links,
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
