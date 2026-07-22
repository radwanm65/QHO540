import express from 'express';
import ViteExpress from 'vite-express';

const app = express();

const PORT = 3000;

ViteExpress.listen(app, PORT, () => `Express server with Vite integration now running on ${PORT}...`);