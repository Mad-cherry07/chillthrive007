import { PrismaClient } from '@prisma/client';
import { services, combos } from '../src/data';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    console.log('Seeding database...');

    // Clear existing data
    await prisma.benefit.deleteMany();
    await prisma.pricing.deleteMany();
    await prisma.service.deleteMany();
    await prisma.combo.deleteMany();
    await prisma.admin.deleteMany();
    await prisma.stat.deleteMany();

    // Seed Services
    for (const service of services) {
        console.log(`Creating service: ${service.title}`);
        await prisma.service.create({
            data: {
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
                benefits: {
                    create: service.benefits.map((b) => ({
                        icon: b.icon,
                        text: b.text,
                    })),
                },
                pricing: {
                    create: service.pricing.map((p) => ({
                        duration: p.duration,
                        price: p.price,
                        popular: p.popular,
                    })),
                },
            },
        });
    }

    // Seed Combos
    for (const combo of combos) {
        console.log(`Creating combo: ${combo.title}`);
        await prisma.combo.create({
            data: {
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

    // Seed Admin
    console.log('Creating admins...');
    const defaultPassword = bcrypt.hashSync('admin123', 10);
    await prisma.admin.create({
        data: {
            username: 'admin',
            password: defaultPassword,
        }
    });

    const superiorPassword = bcrypt.hashSync('akash102', 10);
    await prisma.admin.create({
        data: {
            username: 'AKASH',
            password: superiorPassword,
        }
    });

    // Seed Stats
    console.log('Creating initial stats...');
    const stats = [
        { label: 'Happy Clients', value: '200+', icon: 'Users' },
        { label: 'Years Experience', value: '5+', icon: 'Calendar' },
        { label: 'Services Completed', value: '1000+', icon: 'CheckCircle' },
    ];

    for (const stat of stats) {
        await prisma.stat.create({
            data: stat
        });
    }

    console.log('Seeding finished.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
