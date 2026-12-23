import express, { Request, Response, NextFunction } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config';
import multer from 'multer';
import { createClient } from '@supabase/supabase-js';
import { logActivity } from '../utils/activityLogger';
import { randomBytes } from 'crypto';

const router = express.Router();
const prisma = new PrismaClient();

interface AuthenticatedRequest extends Request {
    userId?: string;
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

const loginSchema = z.object({
    username: z.string().trim().min(3).max(50),
    password: z.string().min(8).max(128),
});

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
});

// Supabase client setup
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabaseStorageBucket = process.env.SUPABASE_STORAGE_BUCKET || 'chill-thrive-assets';

const supabase = supabaseUrl && supabaseServiceRoleKey
    ? createClient(supabaseUrl, supabaseServiceRoleKey, {
        auth: { persistSession: false, autoRefreshToken: false },
    })
    : null;

// Store uploads in memory; Supabase Storage persists the file.
const storage = multer.memoryStorage();
const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (_req, file, cb) => {
        const allowed = ['image/jpeg', 'image/png', 'image/webp'];
        if (!allowed.includes(file.mimetype)) {
            cb(new Error('Only JPEG, PNG, and WebP images are allowed'));
            return;
        }
        cb(null, true);
    }
});

// Middleware to verify token
const verifyToken = (req: Request, res: Response, next: NextFunction) => {
    const authorization = req.headers.authorization;
    const match = /^Bearer\s+(.+)$/i.exec(authorization || '');

    if (!match) return res.status(401).send({ auth: false, message: 'No valid token provided.' });

    jwt.verify(match[1], JWT_SECRET, (err: unknown, decoded: unknown) => {
        if (err) return res.status(401).send({ auth: false, message: 'Failed to authenticate token.' });
        const payload = decoded as { id: string };
        (req as AuthenticatedRequest).userId = payload.id;

        prisma.admin.findUnique({ where: { id: payload.id } }).then(admin => {
            if (!admin) return res.status(401).send({ auth: false, message: 'Admin account no longer exists.' });
            (req as AuthenticatedRequest).username = admin.username;
            next();
        }).catch(() => res.status(500).send({ auth: false, message: 'Authentication failed.' }));
    });
};

router.get('/ping', (req, res) => {
    res.json({ message: 'Admin router is working' });
});

// Admin Login
router.post('/login', loginLimiter, async (req, res) => {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).send({ auth: false, message: 'Invalid credentials format.' });

    const { username, password } = parsed.data;
    try {
        const admin = await prisma.admin.findUnique({ where: { username } });
        if (!admin) return res.status(401).send({ auth: false, token: null });

        const passwordIsValid = await bcrypt.compare(password, admin.password);
        if (!passwordIsValid) return res.status(401).send({ auth: false, token: null });

        const token = jwt.sign({ id: admin.id, role: 'admin' }, JWT_SECRET, { expiresIn: '24h' });
        res.status(200).send({ auth: true, token });
    } catch (error) {
        console.error('Admin login failed:', error);
        res.status(500).send({ auth: false, message: 'Error on the server.' });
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
router.post('/upload', verifyToken, upload.single('image'), async (req, res) => {
    if (!req.file) return res.status(400).send('No file uploaded.');
    if (!supabase) return res.status(503).send('Supabase Storage is not configured.');

    const extensionByMime: Record<string, string> = {
        'image/jpeg': 'jpg',
        'image/png': 'png',
        'image/webp': 'webp',
    };
    const extension = extensionByMime[req.file.mimetype];
    const fileName = `uploads/${Date.now()}-${randomBytes(8).toString('hex')}.${extension}`;

    const { error } = await supabase.storage.from(supabaseStorageBucket).upload(fileName, req.file.buffer, {
        contentType: req.file.mimetype,
        upsert: false,
    });

    if (error) {
        console.error('Supabase upload failed:', error);
        return res.status(500).send('Failed to upload image.');
    }

    const { data } = supabase.storage.from(supabaseStorageBucket).getPublicUrl(fileName);
    res.status(200).json({ filePath: data.publicUrl });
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
        const bookings = await prisma.booking.findMany({ orderBy: { createdAt: 'desc' } });
        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).send('Error fetching bookings.');
    }
});

const bookingStatusSchema = z.object({
    status: z.enum(['pending', 'confirmed', 'completed', 'cancelled']),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    time: z.string().regex(/^\d{2}:\d{2}$/).optional(),
});

router.patch('/bookings/:id', verifyToken, async (req, res) => {
    const parsed = bookingStatusSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: 'Invalid booking update.' });

    try {
        const booking = await prisma.booking.update({
            where: { id: req.params.id },
            data: {
                status: parsed.data.status,
                ...(parsed.data.date ? { date: parsed.data.date } : {}),
                ...(parsed.data.time ? { time: parsed.data.time } : {}),
            }
        });
        await logActivity((req as AuthenticatedRequest).username || 'admin', `Updated booking #${booking.id}: ${booking.status}`);
        res.status(200).json(booking);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update booking.' });
    }
});

router.get('/bookings/export', verifyToken, async (req, res) => {
    try {
        const bookings = await prisma.booking.findMany({ orderBy: { createdAt: 'desc' } });
        const escapeCsv = (value: unknown) => `"${String(value ?? '').replace(/"/g, '""')}"`;
        const header = ['ID', 'Name', 'Email', 'Phone', 'Service', 'Date', 'Time', 'Duration', 'Price', 'Status', 'Created'];
        const rows = bookings.map((booking) => [
            booking.id, booking.name, booking.email, booking.phone, booking.serviceName,
            booking.date, booking.time, booking.duration, booking.price, booking.status, booking.createdAt.toISOString()
        ]);
        const csv = [header, ...rows].map(row => row.map(escapeCsv).join(',')).join('\n');
        res.setHeader('Content-Type', 'text/csv; charset=utf-8');
        res.setHeader('Content-Disposition', 'attachment; filename="chill-thrive-bookings.csv"');
        res.send(csv);
    } catch (error) {
        res.status(500).send('Error exporting bookings.');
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
            where: { id },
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
        await prisma.stat.delete({ where: { id } });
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
    const parsed = z.object({
        username: z.string().trim().min(3).max(50),
        password: z.string().min(10).max(128),
    }).safeParse(req.body);

    if (!parsed.success) return res.status(400).send('A valid username and a 10-character-or-longer password are required.');

    const { username, password } = parsed.data;
    try {
        const existing = await prisma.admin.findUnique({ where: { username } });
        if (existing) return res.status(409).send('Admin already exists.');

        const hashedPassword = await bcrypt.hash(password, 12);
        const admin = await prisma.admin.create({ data: { username, password: hashedPassword } });
        await logActivity((req as AuthenticatedRequest).username || 'admin', `Created admin: ${admin.username}`);
        res.status(201).json({ id: admin.id, username: admin.username });
    } catch (error) {
        res.status(500).send('Error creating admin.');
    }
});

router.delete('/admins/:id', verifyToken, async (req, res) => {
    const id = req.params.id;
    try {
        const adminCount = await prisma.admin.count();
        if (adminCount <= 1) return res.status(409).send('Cannot delete the final administrator account.');

        const target = await prisma.admin.findUnique({ where: { id } });
        if (!target) return res.status(404).send('Admin not found.');
        if ((req as AuthenticatedRequest).userId === id) return res.status(409).send('Cannot delete the currently logged-in administrator.');

        await prisma.admin.delete({ where: { id } });
        await logActivity((req as AuthenticatedRequest).username || 'admin', `Deleted admin: ${target.username}`);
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
        await prisma.galleryImage.delete({ where: { id } });
        await logActivity((req as AuthenticatedRequest).username!, `Deleted gallery image ID: ${id}`);
        res.status(200).send('Gallery image deleted.');
    } catch (error) {
        res.status(500).send('Error deleting gallery image.');
    }
});

export default router;

