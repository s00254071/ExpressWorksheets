import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import swaggerUi from 'swagger-ui-express';
import carRoutes from './routes/cars';
import {authenticateKey} from './middleware/auth.middleware';
import { requestLogger } from './middleware/logger.middleware';
import { swaggerSpec } from './config/swagger';
import { errorHandler } from './middleware/error.middleware';
import authRoutes from './routes/auth';
import { env } from './config/env';

export const app: Application = express();

app.use(cors( {origin: env.corsOrigin,
    credentials: true}))

app.use(express.json());

app.use(cookieParser());

app.use(requestLogger);

app.use(
'/api-docs',
swaggerUi.serve,
swaggerUi.setup(swaggerSpec)
);

app.use('/api/v1/cars', authenticateKey, carRoutes);

app.use('/api/v1/auth', authRoutes);

app.get("/ping", async (_req: Request, res: Response) => {
    res.json({
        message: "hello from Mehmet"
    });
});

app.get("/pong", (_req : Request, res: Response) => {
    console.log("Received request to /pong");
    throw new Error("Simulated error in /pong route");
});

app.get("/pung", async (_req : Request, res: Response) => {
    console.log("Received request to /pung");
    throw new Error("Simulated error in /pung route");
});

app.use(errorHandler);