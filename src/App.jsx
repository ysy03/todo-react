
import { Route, Routes } from 'react-router'
import './App.css'
import Layout from './commonComponent/layout'
import HomeIndex from './PageComponent/Home'
import TodoIndex from './PageComponent/todo/TodoIndex'
import MainIndex from './PageComponent/main/MainIndex'

function App() {
  
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<MainIndex />} />
      </Route>
    </Routes>
  )
}

export default App
