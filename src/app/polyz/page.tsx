import type { Metadata } from 'next';
import PolyzClient from './PolyzClient';

export const metadata: Metadata = {
  title: 'POLYZ — Hello, we are POLYZ!',
  description:
    'POLYZ is MUNTUZ’s brother group — a five-member K-pop boy group of AI characters: Jiho, Ren, Leo, Kai and Ian. Debut single “Hello, World!”.',
};

// POLYZ group page. Reachable at /polyz (muntuz.com/polyz). No middleware
// rule needed: only '/' and a few asset paths are rewritten on the Muntuz
// host, every other path passes through.
export default function PolyzPage() {
  return <PolyzClient />;
}
