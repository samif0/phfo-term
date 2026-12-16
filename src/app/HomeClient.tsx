'use client';

import Button from '@/components/btn';
import { ArrowRightIcon, ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

const GithubIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

// Add a line here to list another profile in the "find me elsewhere" row.
const ELSEWHERE = [
  { label: 'github.com/samif0', href: 'https://github.com/samif0', icon: GithubIcon },
];

export default function HomeClient({ admin }: { admin: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const aboutRef = useRef<HTMLElement>(null);

  const scrollToAbout = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    aboutRef.current?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  };

  useEffect(() => {
    const onScroll = () => {
      setShowNav(window.scrollY > window.innerHeight * 0.1);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const Buttons = ({ onClick }: { onClick?: () => void } = {}) => (
    <>
      <Link href="/writings">
        <Button
          text="writings"
          variant="outline"
          size="medium"
          icon={<ArrowRightIcon className="h-3 w-3" />}
          iconPosition="right"
          onClick={onClick}
        />
      </Link>
      <Link href="/thoughts">
        <Button
          text="thoughts"
          variant="outline"
          size="medium"
          icon={<ArrowRightIcon className="h-3 w-3" />}
          iconPosition="right"
          onClick={onClick}
        />
      </Link>
      <Link href="/programs">
        <Button
          text="programs"
          variant="outline"
          size="medium"
          icon={<ArrowRightIcon className="h-3 w-3" />}
          iconPosition="right"
          onClick={onClick}
        />
      </Link>
      <Link href="/playground">
        <Button
          text="playground"
          variant="outline"
          size="medium"
          icon={<ArrowRightIcon className="h-3 w-3" />}
          iconPosition="right"
          onClick={onClick}
        />
      </Link>
    </>
  );

  return (
    <>
      <nav
        className={`fixed top-0 w-full bg-[rgba(var(--background-rgb),0.8)] backdrop-blur-sm flex justify-center sm:justify-center gap-4 py-2 z-40 transition-opacity ${showNav ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <div className="hidden sm:flex gap-4">
          <Buttons />
        </div>
        <div className="flex sm:hidden justify-between w-full px-4">
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>
      {menuOpen && showNav && (
        <div className="sm:hidden fixed top-10 left-0 right-0 bg-[rgba(var(--background-rgb),0.95)] backdrop-blur-md flex flex-col items-center gap-2 py-4 z-40">
          <Buttons onClick={() => setMenuOpen(false)} />
        </div>
      )}
      {/* Below sm the hero is sized to the small viewport and padded so the buttons clear browser toolbars and the fixed footer. */}
      <section className="flex flex-col items-center justify-end min-h-screen max-sm:min-h-svh pb-24 sm:pb-16 md:pb-20">
        {!showNav && (
          <>
            <button
              type="button"
              onClick={scrollToAbout}
              className="scroll-hint mb-6 text-red-800 dark:text-gray-300"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="scroll-hint__arrow" aria-hidden="true">
                <path d="M12 4l-6 6h4v8h4v-8h4l-6-6z" />
              </svg>
              <span className="scroll-hint__label">scroll up for more info</span>
            </button>
            {/* Four buttons in a row do not fit a phone, so below sm they sit in a 2x2 grid. */}
            <div className="grid w-full max-w-xs grid-cols-2 gap-x-4 sm:flex sm:w-auto sm:max-w-none sm:justify-center sm:gap-4">
              <Buttons />
            </div>
          </>
        )}
      </section>
      <section
        ref={aboutRef}
        className="max-w-3xl mx-auto mt-20 scroll-mt-24 space-y-6 bg-[rgba(var(--background-rgb),0.6)] backdrop-blur-md p-6 text-red-700 dark:text-gray-300"
      >
        <div className="text-center sm:text-left">
          <h1 className="text-4xl sm:text-5xl font-semibold text-red-800 dark:text-gray-400">hello.</h1>
          <h2 className="mt-2 text-xl sm:text-2xl" style={{ color: 'rgba(180, 90, 70, 0.9)' }}>
            research analyst @ Allen Institute for Brain Science | RPI CS &apos;23
          </h2>
          <p className="mt-1 text-base text-red-700/80 dark:text-gray-400">previously: software engineer @ AWS</p>
          <p className="mt-4 text-red-800 dark:text-gray-400">
            self-organizing systems, self-replication, and mechanistic interpretability.
          </p>
        </div>
        <p className="text-red-800 dark:text-gray-400">
          welcome to my corner of the internet. more content will gradually fill this page as i figure out what belongs here.
        </p>
        <p className="text-red-800 dark:text-gray-400">
          in the meantime, explore the links above or check back soon for new thoughts and programs.
        </p>
        <div className="border-t border-red-800/20 dark:border-gray-400/20 pt-5 text-center sm:text-left">
          <h3 className="text-sm text-red-700/80 dark:text-gray-400">find me elsewhere</h3>
          <ul className="mt-3 flex flex-wrap justify-center sm:justify-start gap-3">
            {ELSEWHERE.map(({ label, href, icon: Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm tracking-wide border border-[var(--foreground)] text-[var(--foreground)] rounded transition-colors duration-200 hover:bg-[var(--foreground)] hover:text-[var(--background)]"
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{label}</span>
                  <ArrowTopRightOnSquareIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        {!admin && (
          <div className="mt-4 flex justify-center">
            <Link href="/login">
              <Button text="login" variant="outline" size="small" />
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
