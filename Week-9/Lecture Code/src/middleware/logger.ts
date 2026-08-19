import { Request, Response } from 'express';

export default function logger(req: Request, res: Response, next: () => void) {
    console.log(`Received a request for ${req.originalUrl} at ${new Date().toLocaleString()}.`);
    next();
}