import { useState } from 'react';
import type { StudyNote } from '../data/studyContent';

interface StudyNotesProps {
  notes: StudyNote[];
}

function StudyNotes({ notes }: StudyNotesProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (notes.length === 0) {
    return null;
  }

  return (
    <div className="collapsible-notes">
      <div className="notes-header" onClick={() => setIsOpen(!isOpen)}>
        <h3>Study Notes ({notes.length})</h3>
        <span className={`notes-toggle ${isOpen ? 'open' : ''}`}>▼</span>
      </div>
      {isOpen && (
        <div className="notes-content">
          {notes.map((note) => (
            <p key={note.id} className="note-item">
              {note.content}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

export default StudyNotes;