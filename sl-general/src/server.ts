import {corsMiddleware} from 'src/config/corsOptions';
import {env} from 'src/config/env';
import {HTTP_STATUS} from 'src/constants/httpStatus';
import {artistRouter} from 'src/routes/artistRouter';
import {authRouter} from 'src/routes/authRouter';
import {emailRouter} from 'src/routes/emailRouter';
import {uploadRouter} from 'src/routes/uploadRouter';
import {AuditEvent, logError, logSuccess} from 'src/utils/auditLogger';
import express, {Express, NextFunction, Request, Response} from 'express';

const app: Express = express();
const port = env.SERVER_PORT;

app.use(corsMiddleware);
app.use(express.json());

app.get('/', (_req: Request, res: Response) => {
  res.status(HTTP_STATUS.OK).send('🎧 Creative Sound Lab Server is running!');
});

app.use('/api/auth', authRouter);
app.use('/api/artists', artistRouter);

app.use('/api', emailRouter);
app.use('/api/upload', uploadRouter);

// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: Error, req: Request, res: Response, _next: NextFunction) => {
  logError(AuditEvent.DATABASE_ERROR, req, {
    details: {message: err.message},
    error: err,
  });
  res
    .status(HTTP_STATUS.SERVER_ERROR)
    .json({error: err.message || 'Internal Server Error'});
});

app.listen(port, () => {
  logSuccess(AuditEvent.SERVER_STARTED, undefined, {
    details: {
      message: `🚀 Server running at http://localhost:${port}`,
      corsAllowedOrigins: env.ALLOWED_ORIGINS.includes('*')
        ? 'All origins (*)'
        : env.ALLOWED_ORIGINS,
    },
  });
});
