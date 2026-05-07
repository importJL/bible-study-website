import { useState, useEffect } from 'react';
import type { ReferenceVerse } from '../data/studyContent';
import Modal from './Modal';
import { loadReferenceVerses } from '../utils/loadReferenceVerses';

interface ReferenceVersesButtonProps {
  sectionId: string;
  fallbackVerses?: ReferenceVerse[];
  highlightedReference?: string | null;
  openModal?: boolean;
  onClose?: () => void;
}

const REF_KEY_TO_REFERENCE: Record<string, string> = {
  exodus: "Exodus 3:6",
  psalm110: "Psalm 110:1",
};

function ReferenceVersesButton({ 
  sectionId, 
  fallbackVerses = [], 
  highlightedReference,
  openModal,
  onClose
}: ReferenceVersesButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [referenceVerses, setReferenceVerses] = useState<ReferenceVerse[]>(fallbackVerses);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsLoading(true);
      loadReferenceVerses(sectionId)
        .then((verses) => {
          if (verses.length > 0) {
            setReferenceVerses(verses);
          }
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  }, [isOpen, sectionId]);

  useEffect(() => {
    if (openModal === true && !isOpen) {
      setIsOpen(true);
    }
  }, [openModal, isOpen]);

  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
    if (onClose) {
      onClose();
    }
  };

  const getHighlightClass = (reference: string): string => {
    if (!highlightedReference) return '';
    
    const targetReference = REF_KEY_TO_REFERENCE[highlightedReference];
    if (!targetReference) return '';
    
    // Extract book and chapter (e.g., "Psalm 110" from "Psalm 110:1")
    const targetMatch = targetReference.match(/^(\w+\s+\d+)/);
    if (!targetMatch) return '';
    
    const targetBookChapter = targetMatch[1];
    if (reference.startsWith(targetBookChapter)) {
      return `highlight-${highlightedReference}`;
    }
    return '';
  };

  return (
    <>
      <button className="reference-verses-btn" onClick={handleOpen}>
        Reference Verses ({referenceVerses.length})
      </button>
      <Modal
        isOpen={isOpen}
        onClose={handleClose}
        title="Reference Verses"
      >
        {isLoading ? (
          <p className="modal-loading">Loading...</p>
        ) : (
          <div className="reference-verses-list">
            {referenceVerses.map((rv, idx) => (
              <div 
                key={idx} 
                className={`reference-verse-item ${getHighlightClass(rv.reference)}`}
              >
                <p className="reference-verse-reference">{rv.reference}</p>
                <p className="reference-verse-text">{rv.verse}</p>
                {idx < referenceVerses.length - 1 && <div className="reference-verse-divider" />}
              </div>
            ))}
          </div>
        )}
      </Modal>
    </>
  );
}

export default ReferenceVersesButton;