import React from 'react'
import Home from './pages/home/Home'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import Login from './pages/login/Login';
import Signup from './pages/signup/Signup';

function App() {
  const routes = (
    <Router>
      <Routes>
      <Route path='/home'exact element={<Home/>} />
      <Route path='/login' exact element={<Login/>} />
      <Route path='/signup' exact element={<Signup/>} />
      </Routes>
    </Router>
  )
  return (
    <div>
      {routes}
    </div>
  )
}

export default App