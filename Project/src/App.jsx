import './App.css'
import Name from './Components/Name'
import Price from './Components/Price'
import Description from './Components/Description'
import Image from './Components/Image'

function App() {
  const firstName = ""; // define firstName (adjust as needed or use state/props)
  return (
    <div className="app-container">
      <div className="content-wrapper">
        <div className="card-wrapper">
          <div className="product-card">
            <Image />
            <div className="card-body">
              <Name />
              <Price />
              <Description />
            </div>
          </div>
          
          <div className="greeting-section">
            <h3 className="greeting-text">
              {firstName ? `Hello, ${firstName}!` : "Hello, there!"}
            </h3>
            {firstName && (
              <div className="profile-image-container">
                <img 
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop" 
                  alt="Profile"
                  className="profile-image"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
