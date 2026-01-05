import './styles/App.css'
import { Header } from './components/header.tsx'
import { Cards } from './components/cards.tsx'

function App() {

  return (
    <>
    <header>
      <Header/>
    </header>

    <body>
      <Cards/>
    </body>
    </>
  )
}

export default App
