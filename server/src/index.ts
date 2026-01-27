import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import { PrismaClient } from '@prisma/client';
import adminRoutes from './routes/admin';
import path from 'path';
import bookingRoutes from './routes/bookings';

const app = express();
const prisma = new PrismaClient();
const port = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Serve static files from public/uploads
app.use('/uploads', express.static(path.join(__dirname, '../public/uploads')));

// Debug logging middleware
app.use((req, res, next) => {
    console.log(`[DEBUG] Incoming Request: ${req.method} ${req.url}`);
    next();
});

// Routes
console.log('Registering Admin Routes at /api/admin');
app.use('/api/admin', adminRoutes);

app.use('/api/bookings', bookingRoutes);

app.get('/api/services', async (req, res) => {
    try {
        const services = await prisma.service.findMany({
            include: {
                benefits: true,
                pricing: true
            }
        });
        res.json(services);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch services' });
    }
});

app.get('/api/combos', async (req, res) => {
    try {
        const combos = await prisma.combo.findMany();
        // Parse services JSON string back to array if needed by frontend, 
        // OR frontend handles it. 
        // The original data had it as array of strings.
        // My seed script stringified it.
        // So I should parse it here to maintain compatibility with frontend expected type?
        // Let's check frontend type. Reference `types.ts` if it existed, or `api.ts`.
        // Inspecting seed: type was stringified.
        // Inspecting original data: likely array.
        // Let's parse it returning.
        const parsedCombos = combos.map(c => ({
            ...c,
            services: JSON.parse(c.services)
        }));

        res.json(parsedCombos);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch combos' });
    }
});

app.get('/api/gallery', async (req, res) => {
    try {
        const images = await prisma.galleryImage.findMany();
        res.status(200).json(images);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch gallery images' });
    }
});

// Public Stats endpoint
app.get('/api/stats', async (req, res) => {
    try {
        const stats = await prisma.stat.findMany();
        res.json(stats);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
