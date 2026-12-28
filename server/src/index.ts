import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { PrismaClient } from '@prisma/client';
import adminRoutes from './routes/admin';
import path from 'path';
import bookingRoutes from './routes/bookings';

const app = express();
const prisma = new PrismaClient();
const port = process.env.PORT || 5001;
const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:8080,https://chillthrive07.vercel.app,https://chillthrive007-main.vercel.app')
    .split(',')
    .map(origin => origin.trim())
    .filter(Boolean);

app.disable('x-powered-by');
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
        return callback(new Error('Origin not allowed by CORS'));
    }
}));
app.use(express.json({ limit: '1mb' }));
app.use('/api', rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
}));

// Serve static files from public/uploads
app.use('/uploads', express.static(path.join(__dirname, '../public/uploads')));

// Routes
app.use('/api/admin', adminRoutes);
app.use('/api/bookings', bookingRoutes);

app.get('/api/health', async (_req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`;
        res.json({ status: 'ok' });
    } catch {
        res.status(503).json({ status: 'unavailable' });
    }
});

app.get('/api/services', async (_req, res) => {
    try {
        const services = await prisma.service.findMany({
            include: {
                benefits: true,
                pricing: true
            },
            orderBy: { title: 'asc' }
        });
        res.json(services);
    } catch (error) {
        console.error('Failed to fetch services:', error);
        res.status(500).json({ error: 'Failed to fetch services' });
    }
});

app.get('/api/combos', async (_req, res) => {
    try {
        const combos = await prisma.combo.findMany();
        const parsedCombos = combos.map((combo) => {
            let services: string[] = [];
            let features: string[] = [];

            try { services = JSON.parse(combo.services); } catch { /* Keep empty list */ }
            try { if (combo.features) features = JSON.parse(combo.features); } catch { /* Keep empty list */ }

            return { ...combo, services, features };
        });
        res.json(parsedCombos);
    } catch (error) {
        console.error('Failed to fetch combos:', error);
        res.status(500).json({ error: 'Failed to fetch combos' });
    }
});

app.get('/api/gallery', async (_req, res) => {
    try {
        const images = await prisma.galleryImage.findMany();
        res.status(200).json(images);
    } catch (error) {
        console.error('Failed to fetch gallery images:', error);
        res.status(500).json({ error: 'Failed to fetch gallery images' });
    }
});

app.get('/api/stats', async (_req, res) => {
    try {
        const stats = await prisma.stat.findMany();
        res.json(stats);
    } catch (error) {
        console.error('Failed to fetch stats:', error);
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
