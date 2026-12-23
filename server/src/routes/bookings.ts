import express from 'express';
import { z } from 'zod';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

const bookingSchema = z.object({
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(254),
    phone: z.string().trim().regex(/^[+\d][\d\s().-]{7,20}$/),
    serviceId: z.string().trim().min(1).max(100),
    serviceName: z.string().trim().min(1).max(150),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    time: z.string().regex(/^\d{2}:\d{2}$/),
    duration: z.string().trim().min(1).max(50).default('Unknown'),
    price: z.string().trim().min(1).max(50).default('0'),
});

router.post('/', async (req, res) => {
    const parsed = bookingSchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({ error: 'Please check the booking details.' });
    }

    const bookingDate = new Date(`${parsed.data.date}T${parsed.data.time}:00`);
    if (Number.isNaN(bookingDate.getTime()) || bookingDate.getTime() <= Date.now()) {
        return res.status(400).json({ error: 'Please choose a future date and time.' });
    }

    try {
        const service = await prisma.service.findUnique({ where: { id: parsed.data.serviceId } });
        if (!service) return res.status(400).json({ error: 'The selected service is no longer available.' });

        const existing = await prisma.booking.findFirst({
            where: {
                serviceId: parsed.data.serviceId,
                date: parsed.data.date,
                time: parsed.data.time,
                status: { notIn: ['cancelled'] },
            }
        });
        if (existing) return res.status(409).json({ error: 'That time slot is already booked.' });

        const booking = await prisma.booking.create({ data: parsed.data });
        res.status(201).json(booking);
    } catch (error) {
        console.error('Failed to create booking:', error);
        res.status(500).json({ error: 'Failed to create booking' });
    }
});

export default router;
