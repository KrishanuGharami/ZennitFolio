import Image from 'next/image';
import { AnimatedSkills } from '@/components/animated-skills';

const placeholderAvatar = 'https://image2url.com/images/1760246740505-a8978036-fdb7-4071-a9ae-6d7fb82b36cc.jpg';

export function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
          About Me
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-3">
          <div className="flex justify-center md:col-span-1">
            <div className="relative h-64 w-64">
              <Image
                src={placeholderAvatar}
                alt="Professional photo"
                width={256}
                height={256}
                data-ai-hint="professional photo"
                className="rounded-full object-cover border-4 border-primary/50 shadow-lg"
              />
            </div>
          </div>
          <div className="md:col-span-2 space-y-6 text-lg text-muted-foreground">
            <p>
              Hello! I&apos;m a creative developer with a passion for building beautiful
              and functional digital experiences. With a background in both design
              and engineering, I bridge the gap between aesthetics and
              performance.
            </p>
            <p>
              My journey in tech started with a fascination for how things work,
              which quickly evolved into a career of crafting solutions that
              are not only powerful under the hood but also delightful to use.
            </p>
          </div>
        </div>
        <div className="mt-20">
          <h3 className="text-center text-2xl font-bold tracking-tight sm:text-3xl font-headline">
            My Skills & Tools
          </h3>
          <AnimatedSkills />
        </div>
      </div>
    </section>
  );
}
