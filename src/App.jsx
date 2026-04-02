import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false);

  const [clickPower, setClickPower] = useState(1); 
  const [multiplierCost, setMultiplierCost] = useState(10); 
  
  const [autoClickers, setAutoClickers] = useState(0); 
  const [autoClickerCost, setAutoClickerCost] = useState(50); 

  const handleClick = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setIsAnimating(false);
    }, 300);
    
    setCount((prevCount) => prevCount + clickPower);
  }

  // Fonction d'achat du multiplicateur avec effet exponentiel
  const buyMultiplier = () => {
    if (count >= multiplierCost) {
      setCount((prev) => prev - multiplierCost);
      setClickPower((prev) => prev * 2); // Puissance x2, x4, x8...
      setMultiplierCost((prev) => Math.floor(prev * 3)); // Le prix fait x3
    }
  };

  const buyAutoClicker = () => {
    if (count >= autoClickerCost) {
      setCount((prev) => prev - autoClickerCost);
      setAutoClickers((prev) => prev === 0 ? prev + 1 : prev * 2);
      setAutoClickerCost((prev) => Math.floor(prev * 3));
    }
  };

  useEffect(() => {
    if (autoClickers === 0) return; 

    const timer = setInterval(() => {
      setCount((prevCount) => prevCount + autoClickers);
    }, 1000);

    return () => clearInterval(timer);
  }, [autoClickers]); 

  return (
    <>
      <section id="center" style={{ textAlign: 'center', padding: '20px' }}>
        <div>
          <h1>Tata Cheese clicker 🧀</h1>
          <h2>Tata Cheese count is {count}</h2>
          <p style={{ color: '#888' }}>
            Tata Cheese par seconde : <strong>{autoClickers}</strong> | 
            Tata Cheese par clic : <strong>{clickPower}</strong>
          </p>
        </div>

        <img 
          src='public/tatacheese.jpg'
          className={`my-image ${isAnimating ? 'animate-click' : ''}`}
          onClick={handleClick}
          alt="Tata Cheese"
          style={{ cursor: 'pointer', margin: '20px 0' }} 
        />

        <div style={{ marginTop: '30px', borderTop: '2px solid #444', paddingTop: '20px' }}>
          <h3>Boutique</h3>
          
          <button 
            onClick={buyMultiplier} 
            disabled={count < multiplierCost}
            style={{ margin: '10px', padding: '10px', cursor: count >= multiplierCost ? 'pointer' : 'not-allowed' }}
          >
            <strong>Couteau à Tata Cheese ({clickPower * 2}/clic)</strong> <br/>
            Coût : {multiplierCost} Tata Cheese
          </button>

          <button 
            onClick={buyAutoClicker} 
            disabled={count < autoClickerCost}
            style={{ margin: '10px', padding: '10px', cursor: count >= autoClickerCost ? 'pointer' : 'not-allowed' }}
          >
            <strong>Acheter une AutoClic ({autoClickers === 0 ? '1' : autoClickers * 2}/sec)</strong> <br/>
            Coût : {autoClickerCost} Tata Cheese
          </button>
        </div>
      </section>
    </>
  )
}

export default App