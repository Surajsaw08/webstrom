import dotenv from 'dotenv';
dotenv.config();

//console.log('DATABASE_URL:', process.env.DATABASE_URL);

export default {
  schema: './src/models/*.js',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
};
