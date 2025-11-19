import { useLocation, useNavigate } from 'react-router-dom'
import './StudyCompletePage.css'

function StudyCompletePage() {
  const location = useLocation()
  const navigate = useNavigate()
  
  const { category, incorrectCount, totalCards } = location.state || {
    category: 'unknown',
    incorrectCount: 0,
    totalCards: 0
  }

  const categoryLabels: Record<string, string> = {
    animals: '🐾 Animals',
    food: '🍎 Food',
    verbs: '🏃 Verbs'
  }

  return (
    <div className="study-complete-page">
      <h1>🎉 Study Session Complete!</h1>
      <p className="category-name">{categoryLabels[category] || category}</p>
      
      <div className="completion-stats">
        <div className="stat-card">
          <div className="stat-value">{totalCards}</div>
          <div className="stat-label">Total Cards</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{incorrectCount}</div>
          <div className="stat-label">Incorrect</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{totalCards - incorrectCount}</div>
          <div className="stat-label">Correct</div>
        </div>
      </div>

      <div className="completion-actions">
        <button 
          className="action-button primary"
          onClick={() => navigate('/study')}
        >
          Study Another Category
        </button>
        <button 
          className="action-button secondary"
          onClick={() => navigate('/')}
        >
          Back to Home
        </button>
      </div>
    </div>
  )
}

export default StudyCompletePage

