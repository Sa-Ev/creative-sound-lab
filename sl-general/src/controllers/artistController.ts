import * as artistService from 'src/services/artistService';
import {RequestHandler} from 'express';

const HTTP_OK = 200;
const HTTP_CREATED = 201;
const HTTP_NO_CONTENT = 204;
const HTTP_NOT_FOUND = 404;
const HTTP_SERVER_ERROR = 500;

export const getArtists: RequestHandler = async (req, res) => {
  try {
    const artists = await artistService.getAllArtists();
    res.status(HTTP_OK).json(artists);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err);
    res.status(HTTP_SERVER_ERROR).send('Server error');
  }
};

export const getArtist: RequestHandler = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const artist = await artistService.getArtistById(id);
    if (!artist) {
      return res.status(HTTP_NOT_FOUND).send('Artist not found');
    }
    res.status(HTTP_OK).json(artist);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err);
    res.status(HTTP_SERVER_ERROR).send('Server error');
  }
};

export const createArtist: RequestHandler = async (req, res) => {
  try {
    const {name, photoUrl, description, links} = req.body;
    const artist = await artistService.createArtist({
      name,
      photoUrl,
      description,
      links,
    });
    res.status(HTTP_CREATED).json(artist);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err);
    res.status(HTTP_SERVER_ERROR).send('Server error');
  }
};

export const updateArtist: RequestHandler = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const {name, photoUrl, description, links} = req.body;
    const artist = await artistService.updateArtist(id, {
      name,
      photoUrl,
      description,
      links,
    });
    res.status(HTTP_OK).json(artist);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err);
    res.status(HTTP_SERVER_ERROR).send('Server error');
  }
};

export const deleteArtist: RequestHandler = async (req, res) => {
  try {
    const id = Number(req.params.id);
    await artistService.deleteArtist(id);
    res.sendStatus(HTTP_NO_CONTENT);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err);
    res.status(HTTP_SERVER_ERROR).send('Server error');
  }
};
