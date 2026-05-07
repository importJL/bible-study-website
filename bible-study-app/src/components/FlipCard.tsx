import { useState } from 'react';
import type { StudyQuestion } from '../data/studyContent';

interface FlipCardProps {
  questions: StudyQuestion[];
}

function FlipCard({ questions }: FlipCardProps) {
  const [flippedIds, setFlippedIds] = useState<Set<string>>(new Set());

  const toggleFlip = (id: string) => {
    const newFlipped = new Set(flippedIds);
    if (newFlipped.has(id)) {
      newFlipped.delete(id);
    } else {
      newFlipped.add(id);
    }
    setFlippedIds(newFlipped);
  };

  if (questions.length === 0) {
    return null;
  }

  return (
    <div className="flip-cards">
      <h3>Study Questions</h3>
      <div className="flip-cards-grid">
        {questions.map((q) => (
          <div
            key={q.id}
            className={`flip-card ${flippedIds.has(q.id) ? 'flipped' : ''}`}
            onClick={() => toggleFlip(q.id)}
          >
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div>
                  <h4>{q.question}</h4>
                  <p className="flip-hint">Click to reveal answer</p>
                </div>
              </div>
              <div className="flip-card-back">
                <p>{q.answer}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FlipCard;