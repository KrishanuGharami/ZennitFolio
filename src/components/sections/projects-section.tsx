'use client';

import { useState } from 'react';
import Image from 'next/image';
import { projects } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

type Project = (typeof projects)[0];

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const getProjectImage = (imageKey: string) => {
    return PlaceHolderImages.find((img) => img.id === imageKey);
  };

  return (
    <section id="projects" className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
          My Projects
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-muted-foreground">
          Here are some of the projects I&apos;m proud to have worked on.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const projectImage = getProjectImage(project.image);
            return (
              <Card
                key={project.id}
                className="overflow-hidden group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <CardHeader className="p-0">
                  <div className="relative h-56 w-full">
                    <Image
                      src={projectImage?.imageUrl || ''}
                      alt={project.title}
                      fill
                      data-ai-hint={projectImage?.imageHint}
                      className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="text-xl font-bold">
                    {project.title}
                  </CardTitle>
                  <p className="mt-2 text-muted-foreground line-clamp-2">
                    {project.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      <Dialog
        open={!!selectedProject}
        onOpenChange={(isOpen) => !isOpen && setSelectedProject(null)}
      >
        <DialogContent className="max-w-3xl">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="text-3xl font-bold">
                  {selectedProject.title}
                </DialogTitle>
                <div className="relative mt-4 h-64 md:h-80 w-full rounded-lg overflow-hidden">
                  <Image
                    src={
                      getProjectImage(selectedProject.image)?.imageUrl || ''
                    }
                    alt={selectedProject.title}
                    fill
                    data-ai-hint={
                      getProjectImage(selectedProject.image)?.imageHint
                    }
                    className="object-cover"
                  />
                </div>
                <DialogDescription className="mt-6 text-base text-muted-foreground">
                  {selectedProject.description}
                </DialogDescription>
              </DialogHeader>
              <div className="mt-4">
                <h4 className="font-semibold text-lg mb-2">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
