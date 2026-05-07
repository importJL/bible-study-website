import type { ReferenceVerse } from '../data/studyContent';

const FILE_MAP: Record<string, string> = {
  resurrection: '/reference-verses/marriage-at-resurrection.txt',
  commandment: '/reference-verses/greatest-commandment.txt',
  messiah: '/reference-verses/son-is-messiah.txt',
};

export async function loadReferenceVerses(sectionId: string): Promise<ReferenceVerse[]> {
  const filePath = FILE_MAP[sectionId];
  if (!filePath) {
    return [];
  }

  try {
    const response = await fetch(filePath);
    if (!response.ok) {
      console.error(`Failed to fetch ${filePath}: ${response.status}`);
      return [];
    }

    const text = await response.text();
    const lines = text.trim().split('\n');

    return lines
      .map((line) => {
        const delimiterIndex = line.indexOf(' - ');
        if (delimiterIndex === -1) return null;

        const reference = line.substring(0, delimiterIndex).trim();
        const verse = line.substring(delimiterIndex + 3).trim();

        if (!reference || !verse) return null;

        return { reference, verse };
      })
      .filter((item): item is ReferenceVerse => item !== null);
  } catch (error) {
    console.error(`Error loading reference verses for ${sectionId}:`, error);
    return [];
  }
}