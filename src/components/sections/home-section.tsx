import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function HomeSection() {
  return (
    <section
      id="home"
      className="relative w-full h-[calc(100vh-3.5rem)] min-h-[500px]"
    >
      <div className="absolute inset-0 bg-grid-white/[0.05]"></div>
      <div className="container relative mx-auto flex h-full max-w-screen-md flex-col items-center justify-center px-4 text-center">
        <h1 className="text-5xl font-bold tracking-tighter md:text-7xl lg:text-8xl font-headline">
          Crafting Digital
          <br />
          <span className="text-primary">Experiences</span>
        </h1>
        <p className="mx-auto mt-6 max-w-[700px] text-lg text-muted-foreground md:text-xl">
          I am a passionate developer and designer building modern, responsive,
          and engaging web applications. Welcome to my creative portfolio.
        </p>
        <div className="mt-8 flex gap-4">
          <Button asChild size="lg">
            <Link href="#projects">View My Work</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="#contact">Get In Touch</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
