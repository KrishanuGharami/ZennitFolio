'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Menu, Code2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useState } from 'react';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const closeSheet = () => setIsSheetOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="#home" className="mr-6 flex items-center space-x-2">
            <Image
              src="https://image2url.com/images/1760290915374-5e94ef86-ec9e-4685-bf43-b8e2ddae8882.png"
              alt="ZennitFolio Logo"
              width={24}
              height={24}
              className="h-6 w-6"
            />
            <span className="hidden font-bold sm:inline-block">ZennitFolio</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-foreground/80 text-foreground/60"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                className="mr-2 px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden"
              >
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="pr-0">
              <Link
                href="#home"
                className="mb-4 flex items-center"
                onClick={closeSheet}
              >
                 <Image
                  src="https://image2url.com/images/1760290915374-5e94ef86-ec9e-4685-bf43-b8e2ddae8882.png"
                  alt="ZennitFolio Logo"
                  width={24}
                  height={24}
                  className="mr-2 h-6 w-6"
                />
                <span className="font-bold">ZennitFolio</span>
              </Link>
              <div className="my-4 h-[calc(100vh-8rem)] pb-10 pl-6">
                <div className="flex flex-col space-y-3">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-foreground"
                      onClick={closeSheet}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </SheetContent>
          </Sheet>
          <div className="flex-1 md:hidden">
            <Link href="#home" className="flex items-center space-x-2">
               <Image
                src="https://image2url.com/images/1760290915374-5e94ef86-ec9e-4685-bf43-b8e2ddae8882.png"
                alt="ZennitFolio Logo"
                width={24}
                height={24}
                className="h-6 w-6"
              />
              <span className="font-bold">ZennitFolio</span>
            </Link>
          </div>
          <nav className="flex items-center">
            <Button asChild>
              <Link href="/style-guide-generator">Style Guide Tool</Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
