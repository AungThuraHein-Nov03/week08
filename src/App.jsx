import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import Increment from './components/Increment.jsx';
import Countdown from './components/Countdown.jsx';
import './App.css';

function Home() {
  return (
    <div>
      <h1>Home Page</h1>
      <p>Welcome to the Week 08 App</p>
    </div>
  );
}

function App() {
  return (
    <HashRouter>
      <div className="App">
        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/increment">Increment</Link>
            </li>
            <li>
              <Link to="/countdown">Countdown</Link>
            </li>
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/increment" element={<Increment />} />
          <Route path="/countdown" element={<Countdown />} />
        </Routes>
      </div>
    </HashRouter>
  );
}

export default App;
