import {env} from 'src/config/env';
import {artistRouter} from 'src/routes/artistRouter';
import express, {Express} from 'express';

const app: Express = express();
app.use(express.json());

const port = env.SERVER_PORT;

app.get('/', (req, res) => {
  res.send('Server is running!');
});

app.use('/artists', artistRouter);

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`[server]: Server is running at http://localhost:${port}`);
});
