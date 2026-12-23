const jwtSecret = process.env.JWT_SECRET?.trim();

if (!jwtSecret) {
    if (process.env.NODE_ENV === 'production') {
        throw new Error('JWT_SECRET is required in production');
    }

    console.warn('JWT_SECRET is not set; using an ephemeral development-only secret');
}

export const JWT_SECRET = jwtSecret || 'development-only-secret-not-for-production';
