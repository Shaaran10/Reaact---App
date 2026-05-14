import './App.css'
import {BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Pricing from './Pages/Pricing'
import Community from './Pages/Community'
import Blog from './Pages/Blog'
import Features from './Pages/Features'
function App() {


  return (
    <BrowserRouter>
    <header>
      <nav>
        
        <Link to='/'>Home    </Link>
        <Link to='/Features'>  Features   </Link>
        <Link to='/community'>  Community   </Link>
        <Link to='/Blog'>  Blog    </Link>
        <Link to='/'>  Pricing    </Link>
       
        <button>Join Now</button>
      </nav>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/Features' element={<Features/>}/>
          <Route path='/Community' element={<Community/>}/>
          <Route path='/Blog' element={<Blog/>}/>
          <Route path='/' element={<Pricing/>}/>
        </Routes>
        </header>
    <footer>
      <section>
      <div>
        <img src="src/assets/cc.jpg"/>
        <h3>Nexcent</h3>
        <p>Copyright © 2020 Landify UI Kit.All rights reserved</p>
      </div>
      <div>
        <ul>
          <h3>Company</h3>
          <li>About us</li>
          <li>Blog</li>
           <li>Contact us </li>
           <li>Pricing</li>
           <li>Testimonials</li>
        </ul>

      </div>
      <div>
        <h4>Stay up to date</h4>
        <input type="text" />
      </div>
      
       </section>
    </footer>
    </BrowserRouter>
    
  )
}

export default App
