import { PrismaClient } from '@prisma/client';
import { services, combos } from '../src/data';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    console.log('Seeding application data safely...');

    for (const service of services) {
        await prisma.service.upsert({
            where: { id: service.id },
            update: {
                icon: service.icon,
                title: service.title,
                subtitle: service.subtitle,
                description: service.description,
                longDescription: service.longDescription,
                color: service.color,
                iconBg: service.iconBg,
                iconColor: service.iconColor,
                accentColor: service.accentColor,
                image: service.image,
            },
            create: {
                id: service.id,
                icon: service.icon,
                title: service.title,
                subtitle: service.subtitle,
                description: service.description,
                longDescription: service.longDescription,
                color: service.color,
                iconBg: service.iconBg,
                iconColor: service.iconColor,
                accentColor: service.accentColor,
                image: service.image,
            },
        });

        await prisma.benefit.deleteMany({ where: { serviceId: service.id } });
        await prisma.pricing.deleteMany({ where: { serviceId: service.id } });

        await prisma.benefit.createMany({
            data: service.benefits.map((benefit) => ({
                icon: benefit.icon,
                text: benefit.text,
                serviceId: service.id,
            })),
        });

        await prisma.pricing.createMany({
            data: service.pricing.map((pricing) => ({
                duration: pricing.duration,
                price: pricing.price,
                popular: pricing.popular,
                serviceId: service.id,
            })),
        });
    }

    for (const combo of combos) {
        await prisma.combo.upsert({
            where: { id: combo.id },
            update: {
                title: combo.title,
                services: JSON.stringify(combo.services),
                originalPrice: combo.originalPrice,
                discountedPrice: combo.discountedPrice,
                savings: combo.savings,
                duration: combo.duration,
                badge: combo.badge || null,
            },
            create: {
                id: combo.id,
                title: combo.title,
                services: JSON.stringify(combo.services),
                originalPrice: combo.originalPrice,
                discountedPrice: combo.discountedPrice,
                savings: combo.savings,
                duration: combo.duration,
                badge: combo.badge || null,
            },
        });
    }

    const adminUsername = process.env.SEED_ADMIN_USERNAME?.trim();
    const adminPassword = process.env.SEED_ADMIN_PASSWORD;

    if (!adminUsername || !adminPassword) {
        throw new Error('SEED_ADMIN_USERNAME and SEED_ADMIN_PASSWORD are required');
    }

    await prisma.admin.upsert({
        where: { username: adminUsername },
        update: { password: await bcrypt.hash(adminPassword, 12) },
        create: { username: adminUsername, password: await bcrypt.hash(adminPassword, 12) },
    });

    const stats = [
        { label: 'Happy Clients', value: '200+', icon: 'Users' },
        { label: 'Years Experience', value: '5+', icon: 'Calendar' },
        { label: 'Services Completed', value: '1000+', icon: 'CheckCircle' },
    ];

    for (const stat of stats) {
        const existing = await prisma.stat.findFirst({ where: { label: stat.label } });
        if (existing) {
            await prisma.stat.update({ where: { id: existing.id }, data: stat });
        } else {
            await prisma.stat.create({ data: stat });
        }
    }

    console.log('Safe seeding finished.');
}

main()
    .catch((error) => {
        console.error(error);
        process.exit(1);
    })
    .finally(async () => prisma.$disconnect());
