'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getStyleGuide } from '@/app/actions';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function StyleGuideGeneratorPage() {
  const [urls, setUrls] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [styleGuide, setStyleGuide] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStyleGuide('');
    setError('');

    const urlList = urls.split('\n').filter(url => url.trim() !== '');

    const result = await getStyleGuide({ urls: urlList });

    if (result.success) {
      setStyleGuide(result.data || 'No style guide generated.');
    } else {
      const errorMessage = typeof result.error === 'string'
        ? result.error
        : (result.error as any)?.urls?.join(', ') || 'An unknown error occurred.';
      setError(errorMessage);
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl font-headline">
              AI Style Guide Generator
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Analyze websites and generate a consistent UI style guide.
            </p>
             <Button variant="link" asChild className="mt-2">
              <Link href="/">Back to Portfolio</Link>
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Enter URLs</CardTitle>
              <CardDescription>
                Enter one or more URLs, each on a new line, to analyze for style consistency.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <Textarea
                  value={urls}
                  onChange={(e) => setUrls(e.target.value)}
                  placeholder="https://example.com&#10;https://anotherexample.com"
                  className="min-h-[120px] text-base"
                  disabled={isLoading}
                />
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    'Generate Style Guide'
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {error && (
            <Card className="mt-8 bg-destructive/20 border-destructive">
              <CardHeader>
                <CardTitle className="text-destructive-foreground">Error</CardTitle>
                <CardDescription className="text-destructive-foreground/80">
                  {error}
                </CardDescription>
              </CardHeader>
            </Card>
          )}

          {styleGuide && (
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Generated Style Guide</CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="whitespace-pre-wrap font-sans text-sm bg-muted/50 p-4 rounded-md">
                  <code>{styleGuide}</code>
                </pre>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
