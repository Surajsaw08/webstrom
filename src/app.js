import express, { urlencoded } from 'express';
import helmet from 'helmet';
import logger from '#config/logger.js';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  morgan('combined', {
    stream: { write: message => logger.info(message.trim()) },
  })
);

app.get('/', (req, res) => {
  logger.info('hello from the aquasition !');
  res.status(200).send('HELLO ');
});

export default app;
