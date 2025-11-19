import { Flashcard as FlashcardType } from '../data/flashcards'
import './Flashcard.css'

interface FlashcardProps {
  card: FlashcardType;
  isFlipped: boolean;
  onFlipChange: (flipped: boolean) => void;
}

function Flashcard({ card, isFlipped, onFlipChange }: FlashcardProps) {
  const handleClick = () => {
    if (!isFlipped) {
      onFlipChange(true)
    }
  }

  return (
    <div 
      className={`flashcard ${isFlipped ? 'flipped' : ''}`}
      onClick={handleClick}
    >
      <div className="flashcard-inner">
        <div className="flashcard-front">
          <div className="flashcard-content">
            <h2>{card.spanish}</h2>
            <p className="hint">Click to reveal translation</p>
          </div>
        </div>
        <div className="flashcard-back">
          <div className="flashcard-content">
            <h2>{card.english}</h2>
            <p className="hint">Translation</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Flashcard

