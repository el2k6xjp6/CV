import RootShell from '@/components/RootShell';
import { buildMetadata } from '@/lib/metadata';

export const metadata = buildMetadata('zh');

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="zh">{children}</RootShell>;
}
