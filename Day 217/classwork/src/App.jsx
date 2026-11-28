import './App.css'
import LukasPage from './components/LukasPage'
import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'
import Main from './components/Main'

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Main></Main>}/>
        <Route path='/lukasPage' element={<LukasPage></LukasPage>}/>
      </Routes>
    </>
  )
}

export default App