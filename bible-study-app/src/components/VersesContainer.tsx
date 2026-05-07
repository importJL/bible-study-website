import type { ReactNode } from 'react';
import type { Verse } from '../data/studyContent';

interface VersesContainerProps {
  verses: Verse[];
  sectionId?: string;
  onOpenReferenceModal?: (sectionId: string, refKey: string) => void;
}

function renderVerseText(text: string, sectionId: string | undefined, onOpenReferenceModal: ((sectionId: string, refKey: string) => void) | undefined) {
  if (!sectionId || !onOpenReferenceModal) {
    return text;
  }

  const superscriptRegex = /<sup class=['"]superscript-ref['"] data-ref=['"]([^'"]+)['"]>(\d+)<\/sup>/g;
  
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match;

  while ((match = superscriptRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }
    
    const refKey = match[1];
    const number = match[2];
    
    parts.push(
      <sup 
        key={`${sectionId}-${refKey}-${match.index}`}
        className="superscript-ref"
        onClick={() => onOpenReferenceModal(sectionId, refKey)}
      >
        {number}
      </sup>
    );
    
    lastIndex = match.index + match[0].length;
  }
  
  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }
  
  return parts.length > 0 ? parts : text;
}

function VersesContainer({ verses, sectionId, onOpenReferenceModal }: VersesContainerProps) {
  return (
    <div className="verses-container">
      {verses.map((verse) => (
        <div key={verse.verseNum} className="verse-item">
          <span className="verse-number">{verse.verseNum}</span>
          <span className="verse-text">
            {renderVerseText(verse.text, sectionId, onOpenReferenceModal)}
          </span>
        </div>
      ))}
    </div>
  );
}

export default VersesContainer;