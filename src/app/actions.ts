'use server';

import { z } from 'zod';
import { generateStyleGuide } from '@/ai/flows/generate-style-guide';

const contactFormSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  message: z.string(),
});

export async function submitContactForm(values: z.infer<typeof contactFormSchema>) {
  try {
    // Here you would typically send an email or save to a database
    console.log('New contact form submission:', values);
    // Simulating a successful operation
    return { success: true, message: 'Form submitted successfully.' };
  } catch (error) {
    console.error('Error submitting contact form:', error);
    return { success: false, message: 'Failed to submit form.' };
  }
}

const styleGuideSchema = z.object({
  urls: z.array(z.string().url()).min(1, 'Please enter at least one URL.'),
});

export async function getStyleGuide(values: { urls: string[] }) {
  const parsed = styleGuideSchema.safeParse(values);

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await generateStyleGuide({ urls: parsed.data.urls });
    return { success: true, data: result.styleGuide };
  } catch (error) {
    console.error('Error generating style guide:', error);
    return { success: false, error: 'Failed to generate style guide.' };
  }
}
