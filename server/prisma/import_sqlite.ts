import fs from 'fs';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

interface ExportData {
  services: any[];
  combos: any[];
  stats: any[];
  activityLogs: any[];
  gallery: any[];
  bookings: any[];
}

async function main() {
  const source = process.env.SQLITE_EXPORT_JSON;
  if (!source) throw new Error('SQLITE_EXPORT_JSON is required');

  const data = JSON.parse(fs.readFileSync(source, 'utf8')) as ExportData;

  for (const service of data.services) {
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
        features: service.features ?? null,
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
        features: service.features ?? null,
      },
    });

    await prisma.benefit.deleteMany({ where: { serviceId: service.id } });
    await prisma.pricing.deleteMany({ where: { serviceId: service.id } });

    if (service.benefits.length) {
      await prisma.benefit.createMany({
        data: service.benefits.map((benefit: any) => ({
          icon: benefit.icon,
          text: benefit.text,
          serviceId: service.id,
        })),
      });
    }

    if (service.pricing.length) {
      await prisma.pricing.createMany({
        data: service.pricing.map((pricing: any) => ({
          duration: pricing.duration,
          price: pricing.price,
          originalPrice: pricing.originalPrice ?? null,
          popular: Boolean(pricing.popular),
          serviceId: service.id,
        })),
      });
    }
  }

  for (const combo of data.combos) {
    await prisma.combo.upsert({
      where: { id: combo.id },
      update: {
        title: combo.title,
        services: combo.services,
        originalPrice: combo.originalPrice,
        discountedPrice: combo.discountedPrice,
        savings: combo.savings,
        duration: combo.duration,
        badge: combo.badge ?? null,
        features: combo.features ?? null,
      },
      create: {
        id: combo.id,
        title: combo.title,
        services: combo.services,
        originalPrice: combo.originalPrice,
        discountedPrice: combo.discountedPrice,
        savings: combo.savings,
        duration: combo.duration,
        badge: combo.badge ?? null,
        features: combo.features ?? null,
      },
    });
  }

  for (const stat of data.stats) {
    const existing = await prisma.stat.findFirst({ where: { label: stat.label } });
    if (existing) {
      await prisma.stat.update({ where: { id: existing.id }, data: { value: stat.value, icon: stat.icon } });
    } else {
      await prisma.stat.create({ data: { label: stat.label, value: stat.value, icon: stat.icon } });
    }
  }

  for (const log of data.activityLogs) {
    await prisma.activityLog.create({
      data: {
        adminName: log.adminName,
        action: log.action,
        details: log.details ?? null,
        createdAt: new Date(log.createdAt),
      },
    });
  }

  for (const image of data.gallery) {
    await prisma.galleryImage.create({
      data: { src: image.src, alt: image.alt, category: image.category },
    });
  }

  for (const booking of data.bookings) {
    await prisma.booking.create({
      data: {
        name: booking.name,
        email: booking.email,
        phone: booking.phone,
        serviceId: booking.serviceId,
        serviceName: booking.serviceName,
        date: booking.date,
        time: booking.time,
        duration: booking.duration,
        price: booking.price,
        status: booking.status,
        createdAt: new Date(booking.createdAt),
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

  console.log('SQLite export import completed.');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => prisma.$disconnect());
