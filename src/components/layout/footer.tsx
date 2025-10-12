import Link from 'next/link';
import Image from 'next/image';
import { socialLinks } from '@/lib/data';
import { Button } from '@/components/ui/button';

export function Footer() {
  return (
    <footer className="border-t border-border/40">
      <div className="container mx-auto max-w-screen-2xl px-4">
        <div className="flex flex-col-reverse justify-between gap-y-8 pb-6 pt-10 lg:flex-row lg:items-center lg:pb-10">
          <div className="flex items-center">
             <Image
              src="https://image2url.com/images/1760290915374-5e94ef86-ec9e-4685-bf43-b8e2ddae8882.png"
              alt="ZennitFolio Logo"
              width={24}
              height={24}
              className="mr-2 h-6 w-6"
            />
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
