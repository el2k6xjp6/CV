import RootShell from '@/components/RootShell';
import NotFound from './not-found';

/**
 * Unmatched URLs (the generated 404.html). With one root layout per language
 * there is no shared layout, so this renders its own <html lang="en">.
 */
export const metadata = { title: 'Page Not Found' };

export default function GlobalNotFound() {
  return (
    <RootShell lang="en">
      <NotFound />
    </RootShell>
  );
}
