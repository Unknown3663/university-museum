const SUPABASE_STORAGE_PATH = "/storage/v1/object/public/";
const supabaseOrigin = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).origin
  : "";

// Resolve legacy storage paths to the original upload URL without image transforms.
export function getSupabaseImageSrc(src: string): string {
  const trimmedSrc = src.trim();

  if (!trimmedSrc) {
    return src;
  }

  if (trimmedSrc.startsWith(SUPABASE_STORAGE_PATH) && supabaseOrigin) {
    return `${supabaseOrigin}${trimmedSrc}`;
  }

  return trimmedSrc.startsWith("//") ? `https:${trimmedSrc}` : trimmedSrc;
}
