import HomeBackground from '@/components/home-background';
import Image from 'next/image';
import { isAdmin } from '@/lib/auth';
import HomeClient from './HomeClient';

export default async function Home() {
  const admin = await isAdmin();
  return (
    <>
      <HomeBackground />
      {/* Pinned from sm up. On phones it scrolls away with the hero so it cannot cover the about box. */}
      <div className="absolute sm:fixed top-4 right-4 z-50 flex flex-col items-center gap-2">
        <Image
          src="/images/pixelated-sami.png"
          alt="Sami"
          width={120}
          height={180}
          priority
          className="rounded-lg shadow-lg"
        />
      </div>
      <HomeClient admin={admin} />
    </>
  );
}
