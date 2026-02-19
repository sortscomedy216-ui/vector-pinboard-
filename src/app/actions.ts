'use server';
import { visualPinSearch } from '@/ai/flows/visual-pin-search-flow';

export async function getVisualSuggestions(photoDataUri: string) {
  if (!photoDataUri) {
    return { error: 'Image data is missing.' };
  }
  try {
    const result = await visualPinSearch({ photoDataUri });
    return { suggestions: result.suggestions };
  } catch (e) {
    console.error(e);
    return { error: 'Could not get suggestions from AI. Please try again later.' };
  }
}
