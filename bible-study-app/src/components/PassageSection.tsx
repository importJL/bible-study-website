import { useState } from 'react';
import type { PassageSection as PassageSectionType } from '../data/studyContent';
import VersesContainer from './VersesContainer';
import StudyNotes from './StudyNotes';
import FlipCard from './FlipCard';
import ReferenceVersesButton from './ReferenceVersesButton';

interface PassageSectionProps {
  section: PassageSectionType;
  isActive: boolean;
}

function PassageSection({ section, isActive }: PassageSectionProps) {
  const [highlightedReference, setHighlightedReference] = useState<string | null>(null);
  const [openModal, setOpenModal] = useState(false);

  const handleOpenReferenceModal = (_sectionId: string, refKey: string) => {
    setHighlightedReference(refKey);
    setOpenModal(true);
  };

  const handleCloseReferenceModal = () => {
    setHighlightedReference(null);
    setOpenModal(false);
  };

  if (!isActive) {
    return null;
  }

  return (
    <section id={section.id} className="passage-section">
      <h2>{section.title}</h2>
      <p className="subtitle">{section.subtitle}</p>

      <ReferenceVersesButton 
        sectionId={section.id} 
        fallbackVerses={section.referenceVerses}
        highlightedReference={highlightedReference}
        openModal={openModal}
        onClose={handleCloseReferenceModal}
      />

      <VersesContainer 
        verses={section.verses}
        sectionId={section.id}
        onOpenReferenceModal={handleOpenReferenceModal}
      />

      <StudyNotes notes={section.notes} />

      <FlipCard questions={section.questions} />
    </section>
  );
}

export default PassageSection;