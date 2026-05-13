import './App.css'
import {BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/Pricing'
import About from './pages/Community'
import About from './pages/Blog'
import About from './pages/Features'
function App() {


  return (
    <BrowserRouter>
    <nav>
      <Link to='/'>Home</Link>
      <Link to='/Features'>Features</Link>
      <Link to='/Community'>Community</Link>
      <Link to='/Blog'>Blog</Link>
      <Link to='/Pricing'>Pricing</Link>
    </nav>
    <Routes>
      <Route path='/' element ={<Home/>}/>
      <Route path='/Features' element ={<Features/>}/>
      <Route path='/Community' element ={<Community/>}/>
      <Route path='/Blog' element ={<Blog/>}/>
      <Route path='/Pricing' element ={<Pricing/>}/>
    </Routes> 
    </BrowserRouter>
  )
}
export default App
