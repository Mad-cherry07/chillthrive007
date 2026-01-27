import express, { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { logActivity } from '../utils/activityLogger';

const router = express.Router();
const prisma = new PrismaClient();

interface AuthenticatedRequest extends Request {
    userId?: number;
    username?: string;
    file?: Express.Multer.File;
}

interface PricingInput {
    duration: string;
    price: string;
    originalPrice?: string;
    popular?: boolean;
}

interface BenefitInput {
    icon: string;
    text: string;
}


router.get('/ping', (req, res) => {
    res.json({ message: 'Admin router is working' });
});

// Configure Multer for file upload
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = 'public/uploads';
        // Ensure directory exists
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// Middleware to verify token
const verifyToken = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers['authorization'];
    if (!token) return res.status(403).send({ auth: false, message: 'No token provided.' });

    jwt.verify(token.split(' ')[1], JWT_SECRET, (err: unknown, decoded: any) => {
        if (err) return res.status(500).send({ auth: false, message: 'Failed to authenticate token.' });
        (req as AuthenticatedRequest).userId = decoded.id;
        // Fetch admin username for logging
        prisma.admin.findUnique({ where: { id: decoded.id } }).then(admin => {
            if (admin) (req as AuthenticatedRequest).username = admin.username;
            next();
        }).catch(() => next());
    });
};

// Admin Login
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const admin = await prisma.admin.findUnique({ where: { username } });
        if (!admin) return res.status(404).send('Admin not found.');

        const passwordIsValid = bcrypt.compareSync(password, admin.password);
        if (!passwordIsValid) return res.status(401).send({ auth: false, token: null });

        const token = jwt.sign({ id: admin.id }, JWT_SECRET, { expiresIn: 86400 }); // 24 hours
        res.status(200).send({ auth: true, token: token });
    } catch (error) {
        res.status(500).send('Error on the server.');
    }
});

// --- Services ---

// Get all services (Protected or Public? Usually public, but this is admin route file. let's keep it protected for editing purposes if needed distinct from public API)
// Actually, we can reuse public API for reading, but let's add specific admin endpoints for CRUD.

// Create Service
// Create Service
// Create Service
router.post('/services', verifyToken, async (req: Request, res: Response) => {
    const data = req.body;
    try {
        const { pricing, benefits, ...rest } = data;
        if (rest.features && Array.isArray(rest.features)) {
            rest.features = JSON.stringify(rest.features);
        }
        const service = await prisma.service.create({
            data: {
                ...rest,
                pricing: {
                    create: pricing.map((p: PricingInput) => ({
                        duration: p.duration,
                        price: p.price,
                        originalPrice: p.originalPrice || null,
                        popular: p.popular || false
                    }))
                },
                benefits: {
                    create: benefits.map((b: BenefitInput) => ({
                        icon: b.icon,
                        text: b.text
                    }))
                }
            },
            include: { pricing: true, benefits: true }
        });
        await logActivity((req as AuthenticatedRequest).username!, `Created service: ${service.title}`);
        res.status(201).json(service);
    } catch (error: any) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create service', details: error.message });
    }
});

// Update Service (Prices/Content)
// Update Service (Prices/Content)
// Update Service (Prices/Content)
router.put('/services/:id', verifyToken, async (req: Request, res: Response) => {
    const { id } = req.params;
    const data = req.body;
    try {
        // ... (preserving comments)

        const { pricing, benefits, ...rest } = data;

        const updateData: any = { ...rest };

        if (updateData.features && Array.isArray(updateData.features)) {
            updateData.features = JSON.stringify(updateData.features);
        }

        if (pricing) {
            updateData.pricing = {
                deleteMany: {},
                create: pricing.map((p: PricingInput) => ({
                    duration: p.duration,
                    price: p.price,
                    originalPrice: p.originalPrice || null,
                    popular: p.popular
                }))
            };
        }

        if (benefits) {
            updateData.benefits = {
                deleteMany: {},
                create: benefits.map((b: BenefitInput) => ({
                    icon: b.icon,
                    text: b.text
                }))
            };
        }

        const service = await prisma.service.update({
            where: { id },
            data: updateData,
            include: { pricing: true, benefits: true }
        });
        await logActivity((req as AuthenticatedRequest).username!, `Updated service: ${service.title}`, JSON.stringify(data));
        res.status(200).json(service);
    } catch (error) {
        console.error(error);
        res.status(500).send('Error updating service.');
    }
});

// Delete Service
// Delete Service
router.delete('/services/:id', verifyToken, async (req: any, res) => {
    const { id } = req.params;
    try {
        // Delete related pricing and benefits first due to foreign key constraints if not using cascade
        await prisma.pricing.deleteMany({ where: { serviceId: id } });
        await prisma.benefit.deleteMany({ where: { serviceId: id } });
        await prisma.service.delete({ where: { id } });
        await logActivity(req.username, `Deleted service ID: ${id}`);
        res.status(200).send('Service deleted.');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error deleting service.');
    }
});

// Upload Photo
router.post('/upload', verifyToken, upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).send('No file uploaded.');
    }
    // Return the path relative to the server's public folder
    res.status(200).json({ filePath: `/uploads/${req.file.filename}` });
});

// --- Combos ---

// --- Combos ---

router.put('/combos/:id', verifyToken, async (req, res) => {
    const { id } = req.params;
    const data = req.body;
    try {
        // If services is array, stringify it
        if (data.services && Array.isArray(data.services)) {
            data.services = JSON.stringify(data.services);
        }
        if (data.features && Array.isArray(data.features)) {
            data.features = JSON.stringify(data.features);
        }

        const combo = await prisma.combo.update({
            where: { id },
            data: data
        });
        res.status(200).json(combo);
    } catch (error) {
        res.status(500).send('Error updating combo.');
    }
});

// Create Combo
router.post('/combos', verifyToken, async (req, res) => {
    const data = req.body;
    try {
        if (data.services && Array.isArray(data.services)) {
            data.services = JSON.stringify(data.services);
        }
        if (data.features && Array.isArray(data.features)) {
            data.features = JSON.stringify(data.features);
        }
        const combo = await prisma.combo.create({ data });
        res.status(201).json(combo);
    } catch (error) {
        res.status(500).send('Error creating combo.');
    }
});

// Delete Combo
router.delete('/combos/:id', verifyToken, async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.combo.delete({ where: { id } });
        res.status(200).send('Combo deleted.');
    } catch (error) {
        res.status(500).send('Error deleting combo.');
    }
});

// --- Bookings ---

router.get('/bookings', verifyToken, async (req, res) => {
    try {
        const bookings = await prisma.booking.findMany({
            orderBy: { createdAt: 'desc' }
        });
        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).send('Error fetching bookings.');
    }
});



// --- Stats ---

router.get('/stats', async (req, res) => {
    try {
        const stats = await prisma.stat.findMany();
        res.status(200).json(stats);
    } catch (error) {
        res.status(500).send('Error fetching stats.');
    }
});

router.post('/stats', verifyToken, async (req, res) => {
    try {
        const stat = await prisma.stat.create({ data: req.body });
        res.status(200).json(stat);
    } catch (error) {
        res.status(500).send('Error creating stat.');
    }
});

router.put('/stats/:id', verifyToken, async (req, res) => {
    const { id } = req.params;
    try {
        const stat = await prisma.stat.update({
            where: { id: parseInt(id) },
            data: req.body
        });
        res.status(200).json(stat);
    } catch (error) {
        res.status(500).send('Error updating stat.');
    }
});

router.delete('/stats/:id', verifyToken, async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.stat.delete({ where: { id: parseInt(id) } });
        res.status(200).send('Stat deleted.');
    } catch (error) {
        res.status(500).send('Error deleting stat.');
    }
});

// --- Activity Logs ---

router.get('/activity-logs', verifyToken, async (req, res) => {
    try {
        const logs = await prisma.activityLog.findMany({
            orderBy: { createdAt: 'desc' },
            take: 50
        });
        res.status(200).json(logs);
    } catch (error) {
        res.status(500).send('Error fetching activity logs.');
    }
});

// --- Admin Management ---

router.get('/admins', verifyToken, async (req, res) => {
    try {
        const admins = await prisma.admin.findMany({
            select: { id: true, username: true }
        });
        res.status(200).json(admins);
    } catch (error) {
        res.status(500).send('Error fetching admins.');
    }
});

router.post('/admins', verifyToken, async (req, res) => {
    const { username, password } = req.body;
    try {
        if (!username || !password) return res.status(400).send('Username and password are required.');

        const existing = await prisma.admin.findUnique({ where: { username } });
        if (existing) return res.status(400).send('Admin already exists.');

        const hashedPassword = bcrypt.hashSync(password, 10);
        const admin = await prisma.admin.create({
            data: { username, password: hashedPassword }
        });
        res.status(201).json({ id: admin.id, username: admin.username });
    } catch (error) {
        res.status(500).send('Error creating admin.');
    }
});

router.delete('/admins/:id', verifyToken, async (req, res) => {
    const { id } = req.params;
    try {
        // Prevent deleting self? or just allow for now.
        // Usually, superior admin shouldn't delete themselves if they are the only one.
        await prisma.admin.delete({ where: { id: parseInt(id) } });
        res.status(200).send('Admin deleted.');
    } catch (error) {
        res.status(500).send('Error deleting admin.');
    }
});


// --- Gallery ---

router.get('/gallery', verifyToken, async (req, res) => {
    try {
        const images = await prisma.galleryImage.findMany();
        res.status(200).json(images);
    } catch (error) {
        res.status(500).send('Error fetching gallery images.');
    }
});

router.post('/gallery', verifyToken, async (req, res) => {
    try {
        // Validation could be added here
        const image = await prisma.galleryImage.create({ data: req.body });
        await logActivity((req as AuthenticatedRequest).username!, `Added gallery image: ${image.alt}`);
        res.status(201).json(image);
    } catch (error) {
        res.status(500).send('Error adding gallery image.');
    }
});

router.delete('/gallery/:id', verifyToken, async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.galleryImage.delete({ where: { id: parseInt(id) } });
        await logActivity((req as AuthenticatedRequest).username!, `Deleted gallery image ID: ${id}`);
        res.status(200).send('Gallery image deleted.');
    } catch (error) {
        res.status(500).send('Error deleting gallery image.');
    }
});

export default router;

