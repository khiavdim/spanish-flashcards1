import { useNavigate } from 'react-router-dom'
import './HomePage.css'

function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="home-page">
      <h1>🇪🇸 Spanish Flashcards</h1>
      <p className="welcome-message">Welcome! Choose a mode to start learning Spanish vocabulary.</p>
      
      <div className="navigation-buttons">
        <button 
          className="nav-button study-button"
          onClick={() => navigate('/study')}
        >
          📚 Study Mode
        </button>
        
        <button 
          className="nav-button quiz-button"
          onClick={() => navigate('/quiz')}
        >
          ✏️ Quiz Mode
        </button>
        
        <button 
          className="nav-button stats-button"
          onClick={() => navigate('/stats')}
        >
          📊 Stats Page
        </button>
      </div>
    </div>
  )
}

export default HomePage

