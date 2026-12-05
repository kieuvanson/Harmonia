import HomePage from './pages/HomePage.jsx';
import YachtDetailPage from './pages/YachtDetailPage.jsx';

function App() {
  const yachtMatch = window.location.pathname.match(/^\/yacht\/([^/]+)\/?$/);

  if (yachtMatch) {
    return <YachtDetailPage slug={yachtMatch[1]} />;
  }

  return <HomePage />;
}

export default App;
