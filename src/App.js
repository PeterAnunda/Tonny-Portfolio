import './App.css';
// Import the main Portfolio component
import Portfolio from './Portfolio';

function App() {
  return (
    <div className="App">
      {/* Replacing the default header with your Portfolio.
        This will now display your About, Skills, Experience, 
        Projects, and Education components.
      */}
      <Portfolio />
    </div>
  );
}

export default App;