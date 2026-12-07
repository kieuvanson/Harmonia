import HomePage from './pages/HomePage.jsx';
import YachtDetailPage from './pages/YachtDetailPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import ContactWidgets from './components/ContactWidgets.jsx';
import { LanguageProvider } from './i18n/LanguageContext.jsx';

function App() {
  const pathname = window.location.pathname;
  const yachtMatch = pathname.match(/^\/yacht\/([^/]+)\/?$/);

  if (yachtMatch) {
    return (
      <LanguageProvider>
        <YachtDetailPage slug={yachtMatch[1]} />
        <ContactWidgets />
      </LanguageProvider>
    );
  }

  if (pathname.replace(/\/+$/, '') === '/login') {
    return (
      <LanguageProvider>
        <LoginPage />
        <ContactWidgets />
      </LanguageProvider>
    );
  }

  return (
    <LanguageProvider>
      <HomePage />
      <ContactWidgets waitForIntro />
    </LanguageProvider>
  );
}

export default App;
