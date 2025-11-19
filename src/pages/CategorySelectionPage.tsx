import { useNavigate } from 'react-router-dom'
import { flashcards } from '../data/flashcards'
import './CategorySelectionPage.css'

function CategorySelectionPage() {
  const navigate = useNavigate()

  // Get unique categories from flashcards
  const categories = Array.from(new Set(flashcards.map(card => card.category)))
  
  const categoryLabels: Record<string, string> = {
    animals: '🐾 Animals',
    food: '🍎 Food',
    verbs: '🏃 Verbs'
  }

  const handleCategorySelect = (category: string) => {
    navigate(`/study/${category}`)
  }

  return (
    <div className="category-selection-page">
      <h1>Select a Category</h1>
      <p className="subtitle">Choose a category to start studying</p>
      
      <div className="category-buttons">
        {categories.map(category => (
          <button
            key={category}
            className="category-button"
            onClick={() => handleCategorySelect(category)}
          >
            {categoryLabels[category] || category}
          </button>
        ))}
      </div>
      
      <button 
        className="back-button"
        onClick={() => navigate('/')}
      >
        ← Back to Home
      </button>
    </div>
  )
}

export default CategorySelectionPage
