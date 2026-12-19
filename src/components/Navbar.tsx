'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Blog', href: '/blog' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // 1. Automatically close menu when the route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // 2. Lock background scrolling & handle Escape key / desktop resize
  useEffect(() => {
    if (!isOpen) return;

    // Prevent background page scroll
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    const handleResize = () => {
      // Close mobile menu if screen expands past Tailwind's 'md' breakpoint (768px)
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = originalStyle;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-gray-200/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand / Logo */}
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-gray-900"
            onClick={() => setIsOpen(false)}
          >
            Studio 25<span className="text-blue-600">.</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex md:items-center md:gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors ${
                    isActive
                      ? 'font-semibold text-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Call to Action */}
          <div className="hidden md:flex md:items-center md:gap-4">
            <Link
              href="/login"
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-gray-800"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Open Button */}
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100 md:hidden"
            aria-label="Open Menu"
            aria-expanded={isOpen}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex h-[100dvh] w-full flex-col bg-white md:hidden"
          role="dialog"
          aria-modal="true"
        >
          {/* Overlay Header (matches main navbar height & alignment) */}
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-gray-200/80 px-4 sm:px-6">
            <Link
              href="/"
              className="text-xl font-bold tracking-tight text-gray-900"
              onClick={() => setIsOpen(false)}
            >
              Studio 25<span className="text-blue-600">.</span>
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100"
              aria-label="Close Menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Scrollable Overlay Body */}
          <div className="flex flex-1 flex-col justify-between overflow-y-auto px-4 py-6 sm:px-6">
            <nav className="flex flex-col space-y-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`rounded-lg px-4 py-3 text-lg font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-50 font-semibold text-blue-600'
                        : 'text-gray-800 hover:bg-gray-50'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Bottom Call to Action Buttons */}
            <div className="mt-8 flex flex-col gap-3 border-t border-gray-200 pt-6">
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-center text-base font-medium text-gray-800 transition hover:bg-gray-50"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                onClick={() => setIsOpen(false)}
                className="w-full rounded-lg bg-gray-900 px-4 py-3 text-center text-base font-medium text-white shadow-sm transition hover:bg-gray-800"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
