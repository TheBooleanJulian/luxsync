// Sample data for the archived demo build (NEXT_PUBLIC_DEMO_MODE=1).
// The original Supabase project and B2 bucket are gone; these records follow
// the same shapes as src/types/database.ts so every page still renders.
import type { Gallery, Photo } from '@/types/database';

export const DEMO = process.env.NEXT_PUBLIC_DEMO_MODE === '1';

const img = (seed: string, w: number, h: number) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const demoGalleries: Gallery[] = [
  { id: 'g-gala', title: 'Annual Gala Night', event_date: '2025-11-14', folder_name: 'annual-gala-2025', cover_image_url: '' },
  { id: 'g-launch', title: 'Product Launch', event_date: '2025-09-03', folder_name: 'product-launch', cover_image_url: '', access_pin: '2468' },
  { id: 'g-offsite', title: 'Team Offsite', event_date: '2025-06-21', folder_name: 'team-offsite', cover_image_url: '' },
] as Gallery[];

const sizes: [number, number][] = [[1200, 800], [800, 1200], [1200, 900], [900, 1200], [1200, 800], [1000, 1000], [800, 1200], [1200, 800], [1200, 900]];
const users = ['alex', 'sam', null];

export const demoPhotos: Photo[] = demoGalleries.flatMap((g, gi) =>
  sizes.map(([w, h], i) => {
    const user = users[(i + gi) % users.length];
    const name = `IMG_${String(gi * 100 + i + 1).padStart(4, '0')}.jpg`;
    return {
      id: `${g.folder_name}/${name}`,
      gallery_id: g.id,
      user_tag_id: user,
      b2_file_key: user ? `${g.folder_name}/${user}/${name}` : `${g.folder_name}/${name}`,
      public_url: img(`luxsync-${g.folder_name}-${i}`, w, h),
      width: w,
      height: h,
    } as Photo;
  })
);

export const demoUsers = ['alex', 'sam'];
export const photosForGallery = (galleryId: string) => demoPhotos.filter((p) => p.gallery_id === galleryId);
export const galleryByFolder = (folder: string) =>
  demoGalleries.find((g) => g.folder_name === folder || g.id === folder) ?? null;
export const galleriesForUser = (user: string) =>
  demoGalleries.filter((g) => photosForGallery(g.id).some((p) => p.user_tag_id === user));
