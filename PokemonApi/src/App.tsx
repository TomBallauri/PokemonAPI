import React from 'react';
import './styles/App.css'
import { LocaleProvider } from './context/LocaleContext.tsx';
import { AppRouter } from './router';

function App() {
    const [language, setLanguage] = React.useState('fr');
  
  return (
      <LocaleProvider value= {{ language, setLanguage }}>
        <AppRouter />
      </LocaleProvider>
  )
}

export default App
