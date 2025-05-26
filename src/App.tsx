import React from 'react';
import Home from './pages/Home';
import './index.css';

function App() {
  // Update the document title
  React.useEffect(() => {
    document.title = 'Dark Side Music | Fotografía, Video y Grabación';
  }, []);

  return <Home />;
}

export default App;