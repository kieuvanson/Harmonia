import HomePage from './pages/HomePage.jsx';
import YachtDetailPage from './pages/YachtDetailPage.jsx';
import ContactWidgets from './components/ContactWidgets.jsx';

function App() {
  const yachtMatch = window.location.pathname.match(/^\/yacht\/([^/]+)\/?$/);

  if (yachtMatch) {
    return (
      <>
        <YachtDetailPage slug={yachtMatch[1]} />
        <ContactWidgets />
      </>
    );
  }

  return (
    <>
      <HomePage />
      <ContactWidgets waitForIntro />
    </>
  );
}

export default App;
