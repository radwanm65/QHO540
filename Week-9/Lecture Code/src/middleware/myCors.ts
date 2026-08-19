// import the Request and Response types from Express so we can use them when
// declaring the types of our middleware function parameters
import { Request, Response } from 'express';

export default function myCors(allowedClient: string) {
     return (req: Request, res: Response, next: () => void) => {
        res.set('Access-Control-Allow-Origin', allowedClient);
        next();
     }    
}