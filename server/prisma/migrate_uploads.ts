import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const bucket = process.env.SUPABASE_STORAGE_BUCKET || 'chill-thrive-assets';

if (!supabaseUrl || !serviceRoleKey) {
  throw new Error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required');
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

async function main() {
  const { error: bucketError } = await supabase.storage.createBucket(bucket, {
    public: true,
    fileSizeLimit: '5MB',
    allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
  });

  if (bucketError && !bucketError.message.toLowerCase().includes('already exists')) {
    throw bucketError;
  }

  const sourceDirectory = path.resolve(__dirname, '../public/uploads');
  const files = fs.readdirSync(sourceDirectory).filter((file) => {
    const mime = path.extname(file).toLowerCase();
    return ['.jpg', '.jpeg', '.png', '.webp'].includes(mime);
  });

  const manifest: Array<{ file: string; publicUrl: string }> = [];

  for (const file of files) {
    const source = path.join(sourceDirectory, file);
    const target = `uploads/${file}`;
    const bytes = fs.readFileSync(source);
    const extension = path.extname(file).toLowerCase();
    const contentType = extension === '.png'
      ? 'image/png'
      : extension === '.webp'
        ? 'image/webp'
        : 'image/jpeg';

    const { error } = await supabase.storage.from(bucket).upload(target, bytes, {
      contentType,
      upsert: true,
    });

    if (error) throw error;

    const { data } = supabase.storage.from(bucket).getPublicUrl(target);
    manifest.push({ file, publicUrl: data.publicUrl });
  }

  fs.writeFileSync(
    path.resolve(__dirname, '../../server/public/uploads-migration.json'),
    JSON.stringify(manifest, null, 2),
  );

  console.log(`Migrated ${manifest.length} uploaded images to Supabase Storage.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
