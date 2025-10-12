import Link from 'next/link';
import { Code2 } from 'lucide-react';
import { socialLinks } from '@/lib/data';
import { Button } from '@/components/ui/button';

export function Footer() {
  return (
    <footer className="border-t border-border/40">
      <div className="container mx-auto max-w-screen-2xl px-4">
        <div className="flex flex-col-reverse justify-between gap-y-8 pb-6 pt-10 lg:flex-row lg:items-center lg:pb-10">
          <div className="flex items-center">
            <Code2 className="mr-2 h-6 w-6 text-primary" />
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} ZennitFolio. All rights
              reserved.
            </p>
          </div>
          <div className="flex items-center space-x-2">
            {socialLinks.map((social) => (
              <Button
                key={social.name}
                variant="ghost"
                size="icon"
                asChild
              >
                <Link href={social.url} aria-label={social.name} target="_blank">
                  <social.icon className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
                </Link>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
