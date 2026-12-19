import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionProvider } from './context/MotionContext';
import './styles/tokens.css';
import './styles/globals.css';
import './styles/homepage.css';
import './styles/developer-workspace.css';
import './styles/about.css';
import './styles/skills.css';
import './styles/projects.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionProvider>
      <App />
    </MotionProvider>
  </StrictMode>
);
