
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const logActivity = async (adminName: string, action: string, details?: string) => {
    try {
        await prisma.activityLog.create({
            data: {
                adminName,
                action,
                details
            }
        });
        console.log(`[ACTIVITY] ${adminName} - ${action}`);
    } catch (error) {
        console.error('Failed to log activity:', error);
    }
};
