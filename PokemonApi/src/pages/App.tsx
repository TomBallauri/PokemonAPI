import React from 'react';
import { LocaleProvider } from '../context/LocaleContext';
import { AppRouter } from '../router';
import '../styles/App.css';

function App() {
  const [language, setLanguage] = React.useState('fr');

  return (
    <LocaleProvider value={{ language, setLanguage }}>
      <AppRouter />
    </LocaleProvider>
  );
}

export default App;
