import { useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const helloWorldApi = async () => {
    try {
      const response = await axios.get(`${API}/`);
      console.log(response.data.message);
    } catch (e) {
      console.error(e, `errored out requesting / api`);
    }
  };

  useEffect(() => {
    helloWorldApi();
  }, []);

  return (
    <div className="home-container">
      <div className="hero-section">
        <div className="sparkle-icon-large">✨</div>
        <h1>Meesho Catalog Automation</h1>
        <p className="tagline">AI-powered Chrome Extension for Meesho Sellers</p>
        <p className="description">
          Upload product images → Generate SEO content → Auto-fill catalog forms in seconds
        </p>
        
        <div className="cta-buttons">
          <a href="/extension-demo.html" className="btn-primary">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7"></rect>
              <rect x="14" y="3" width="7" height="7"></rect>
              <rect x="14" y="14" width="7" height="7"></rect>
              <rect x="3" y="14" width="7" height="7"></rect>
            </svg>
            View Extension Demo
          </a>
          <a href={`${API}/`} target="_blank" rel="noopener noreferrer" className="btn-secondary">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="16 18 22 12 16 6"></polyline>
              <polyline points="8 6 2 12 8 18"></polyline>
            </svg>
            Test API
          </a>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🖼️</div>
            <h3>AI Image Analysis</h3>
            <p>Gemini 3 Flash detects product attributes automatically</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>SEO Optimization</h3>
            <p>Keyword-rich titles & conversion-focused descriptions</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Smart Pricing</h3>
            <p>AI-powered price suggestions based on category</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Auto-Fill</h3>
            <p>One-click form filling on Meesho catalog pages</p>
          </div>
        </div>

        <div className="installation-section">
          <h2>Quick Installation</h2>
          <div className="steps">
            <div className="step">
              <span className="step-number">1</span>
              <div className="step-content">
                <strong>Open Chrome Extensions</strong>
                <code>chrome://extensions/</code>
              </div>
            </div>
            <div className="step">
              <span className="step-number">2</span>
              <div className="step-content">
                <strong>Enable Developer Mode</strong>
                <span>Toggle in top-right corner</span>
              </div>
            </div>
            <div className="step">
              <span className="step-number">3</span>
              <div className="step-content">
                <strong>Load Extension</strong>
                <span>Click "Load unpacked" → Select <code>/app/extension</code></span>
              </div>
            </div>
          </div>
        </div>

        <div className="stats-section">
          <div className="stat">
            <div className="stat-value">85%</div>
            <div className="stat-label">Time Saved</div>
          </div>
          <div className="stat">
            <div className="stat-value">3-8s</div>
            <div className="stat-label">AI Analysis</div>
          </div>
          <div className="stat">
            <div className="stat-value">25+</div>
            <div className="stat-label">Keywords Generated</div>
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}>
            <Route index element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;