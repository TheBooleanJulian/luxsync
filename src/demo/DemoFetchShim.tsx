'use client';

// Archived demo only: there are no API routes in the static export, so answer
// the client's /api/* calls in the browser from the sample data. Patched at
// module load, before any component effect runs.
import {
  DEMO, demoGalleries, demoPhotos, galleriesForUser, galleryByFolder, photosForGallery,
} from './data';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
const disabled = () => json({ success: false, message: 'Disabled in the archived demo (no storage backend).' });

function route(path: string, init?: RequestInit): Response | null {
  const body = init?.body && typeof init.body === 'string' ? JSON.parse(init.body) : {};
  let m: RegExpMatchArray | null;
  if (path === '/api/galleries') return json({ success: true, galleries: demoGalleries });
  if ((m = path.match(/^\/api\/galleries\/user\/([^/]+)$/))) return json({ galleries: galleriesForUser(decodeURIComponent(m[1])) });
  if ((m = path.match(/^\/api\/photos\/user\/([^/]+)$/))) {
    const user = decodeURIComponent(m[1]);
    return json({ photos: demoPhotos.filter((p) => p.user_tag_id === user) });
  }
  if ((m = path.match(/^\/api\/photos\/gallery\/([^/]+)$/))) return json({ photos: photosForGallery(decodeURIComponent(m[1])) });
  if (path === '/api/gallery/validate-pin') {
    const g = galleryByFolder(body.folderName);
    return json({ valid: !!g && (!g.access_pin || g.access_pin === body.pin) });
  }
  if (path === '/api/admin/login') return json({ success: true });
  if (path === '/api/admin/list-files') {
    return json({
      success: true,
      files: demoPhotos.slice(0, 12).map((p) => ({
        fileName: p.b2_file_key.split('/').pop(), b2Path: p.b2_file_key, url: p.public_url, size: 2_400_000 + p.width * 300,
      })),
    });
  }
  if (path.startsWith('/api/')) return disabled();
  return null;
}

if (DEMO && typeof window !== 'undefined') {
  const realFetch = window.fetch.bind(window);
  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = new URL(typeof input === 'string' || input instanceof URL ? input : input.url, window.location.href);
    const res = url.origin === window.location.origin ? route(url.pathname.replace(/\/$/, ''), init) : null;
    return res ?? realFetch(input, init);
  };
}

export default function DemoBanner() {
  if (!DEMO) return null;
  return (
    <div className="bg-amber-50 border-b border-amber-200 text-amber-900 text-sm text-center px-4 py-2">
      Archived demo of LuxSync v1: sample photos, no backend. Try <a className="underline" href="/alex/">/alex</a>,
      the PIN-protected gallery (PIN 2468) or <a className="underline" href="/admin/">/admin</a> (any password).
    </div>
  );
}
