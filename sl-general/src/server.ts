import {corsMiddleware} from 'src/config/corsOptions';
import {env} from 'src/config/env';
import {HTTP_STATUS} from 'src/constants/httpStatus';
import {artistRouter} from 'src/routes/artistRouter';
import {authRouter} from 'src/routes/authRouter';
import express, {Express, NextFunction, Request, Response} from 'express';

const app: Express = express();

const port = env.SERVER_PORT;

app.use(corsMiddleware);
app.use(express.json());

app.get('/', (_req: Request, res: Response) => {
  res.status(HTTP_STATUS.OK).send('🎧 Creative Sound Lab Server is running!');
});

app.use('/api/auth', authRouter);
app.use('/artists', artistRouter);

// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  // eslint-disable-next-line no-console
  console.error('[ERROR]', err.message);
  res
    .status(HTTP_STATUS.SERVER_ERROR)
    .json({error: err.message || 'Internal Server Error'});
});

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`[server]: 🚀 Running at http://localhost:${port}`);
  // eslint-disable-next-line no-console
  console.log('[CORS] Allowed origins:', env.ALLOWED_ORIGINS);
});
