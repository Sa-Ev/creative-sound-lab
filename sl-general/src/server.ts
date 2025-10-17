import {env} from 'src/config/env';
import {HTTP_STATUS} from 'src/constants/httpStatus';
import {artistRouter} from 'src/routes/artistRouter';
import cors from 'cors';
import express, {Express, NextFunction, Request, Response} from 'express';

const app: Express = express();
const port = env.SERVER_PORT;

const allowedOrigins = [
  'http://localhost:5174',
  'http://127.0.0.1:5174',
  'http://172.20.16.1:5174',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://172.20.16.1:5173',
  process.env.CLIENT_URL,
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) {
        return callback(null, true);
      }

      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        // eslint-disable-next-line no-console
        console.warn(`Blocked CORS request from: ${origin}`);
        callback(new Error('Not allowed by CORS'));
      }
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  }),
);

app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.status(HTTP_STATUS.OK).send('Server is running!');
});

app.use('/artists', artistRouter);

app.use(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (err: Error, req: Request, res: Response, next: NextFunction) => {
    // eslint-disable-next-line no-console
    console.error('[ERROR]', err.message);
    res
      .status(HTTP_STATUS.SERVER_ERROR)
      .json({error: err.message || 'Internal Server Error'});
  },
);

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`[server]: Server is running at http://localhost:${port}`);
});
