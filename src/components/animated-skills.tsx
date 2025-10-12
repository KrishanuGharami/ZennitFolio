'use client';

import { useState, useEffect } from 'react';
import { skills } from '@/lib/data';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';

export function AnimatedSkills() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 200); // Small delay to ensure component is mounted
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-4">
      {skills.map((skill, index) => (
        <div
          key={skill.name}
          className="transform transition-all duration-500 ease-out"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
            transitionDelay: `${index * 100}ms`,
          }}
        >
          <Card className="h-full bg-card/50 hover:bg-card hover:border-primary/50 transition-all group">
            <CardHeader className="flex flex-col items-center justify-center text-center">
              <skill.icon className="h-10 w-10 mb-4 text-primary transition-transform group-hover:scale-110" />
              <CardTitle className="text-lg font-medium">
                {skill.name}
              </CardTitle>
            </CardHeader>
          </Card>
        </div>
      ))}
    </div>
  );
}
