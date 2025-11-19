import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { flashcards, Flashcard } from '../data/flashcards'
import FlashcardComponent from '../components/Flashcard'
import './StudyPage.css'

function StudyPage() {
  const { category } = useParams<{ category: string }>()
  const navigate = useNavigate()
  
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [incorrectCards, setIncorrectCards] = useState<Flashcard[]>([])
  const [showButtons, setShowButtons] = useState(false)

  // Filter flashcards by category
  const categoryCards = flashcards.filter(
    card => card.category === category
  )

  const currentCard = categoryCards[currentIndex]

  useEffect(() => {
    setIsFlipped(false)
    setShowButtons(false)
  }, [currentIndex])

  const handleFlip = () => {
    if (!isFlipped) {
      setIsFlipped(true)
      setShowButtons(true)
    }
  }

  const handleAnswer = (isCorrect: boolean) => {
    let updatedIncorrectCards = incorrectCards
    
    if (!isCorrect && currentCard) {
      // Track incorrect answer
      const exists = incorrectCards.some(
        card => card.spanish === currentCard.spanish && 
                card.english === currentCard.english
      )
      if (!exists) {
        updatedIncorrectCards = [...incorrectCards, currentCard]
        setIncorrectCards(updatedIncorrectCards)
      }
    }

    // Move to next card
    if (currentIndex < categoryCards.length - 1) {
      setCurrentIndex(prev => prev + 1)
    } else {
      // All cards reviewed
      navigate('/study/complete', { 
        state: { 
          category, 
          incorrectCount: updatedIncorrectCards.length,
          totalCards: categoryCards.length
        } 
      })
    }
  }

  if (!category || categoryCards.length === 0) {
    return (
      <div className="study-page">
        <h1>Category not found</h1>
        <button onClick={() => navigate('/study')}>Back to Categories</button>
      </div>
    )
  }

  return (
    <div className="study-page">
      <div className="study-header">
        <button 
          className="back-button"
          onClick={() => navigate('/study')}
        >
          ← Back
        </button>
        <div className="progress">
          Card {currentIndex + 1} of {categoryCards.length}
        </div>
      </div>

      <div className="flashcard-container">
        {currentCard && (
          <FlashcardComponent
            card={currentCard}
            isFlipped={isFlipped}
            onFlipChange={handleFlip}
          />
        )}
      </div>

      {showButtons && (
        <div className="answer-buttons">
          <button
            className="answer-button correct-button"
            onClick={() => handleAnswer(true)}
          >
            ✅ I got it right
          </button>
          <button
            className="answer-button incorrect-button"
            onClick={() => handleAnswer(false)}
          >
            ❌ I got it wrong
          </button>
        </div>
      )}
    </div>
  )
}

export default StudyPage

