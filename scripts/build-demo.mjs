// Builds the archived demo (static export with sample data) into out/.
// A script instead of `VAR=1 next build` so it also works in Windows shells.
import { execSync } from 'node:child_process';

execSync('npx next build', { stdio: 'inherit', env: { ...process.env, NEXT_PUBLIC_DEMO_MODE: '1' } });
