import { createClient } from '@/lib/supabase';

const supabase = createClient();

/**
 * Uploads a file to a specific Supabase Bucket with a randomized path.
 */
export async function uploadToBucket(
  bucket: 'plans' | 'protocols' | 'avatars' | 'videos',
  file: File,
  path: string = ''
) {
  const fileExt = file.name.split('.').pop();
  const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`;
  const filePath = path ? `${path}/${fileName}` : fileName;

  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (error) {
    throw new Error(`STORAGE_UPLOAD_ERROR: ${error.message}`);
  }

  const { data: { publicUrl } } = supabase.storage
    .from(bucket)
    .getPublicUrl(filePath);

  return { path: data.path, publicUrl };
}

/**
 * Deletes a file from the specified bucket.
 */
export async function deleteFromBucket(
  bucket: 'plans' | 'protocols' | 'avatars' | 'videos',
  path: string
) {
  const { error } = await supabase.storage
    .from(bucket)
    .remove([path]);

  if (error) {
    throw new Error(`STORAGE_DELETE_ERROR: ${error.message}`);
  }
}
