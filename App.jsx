import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './components/home'
import Men from './components/men'
import Women from './components/women'
import Kids from './components/kids'
import Login from './components/login'
import ProtectedRoutes from './components/protectedroutes'
import Logout from './components/logout'

function App() {
  return (
    <>
      <BrowserRouter>
        

        <Routes>
          <Route path='/' element={<Login/>}/>
          <Route path="/home"   element={
                            <ProtectedRoutes>
                              <Home />
                            </ProtectedRoutes>
           } />
          <Route path="/men" element={
                                      <ProtectedRoutes>
                                        <Men/>
                                        </ProtectedRoutes>
                                      } />
          <Route path="/women" element={
                                      <ProtectedRoutes>
                                        <Women/>
                                        </ProtectedRoutes>
                                      } />
          <Route path="/kids" element={
                                      <ProtectedRoutes>
                                        <Kids/>
                                        </ProtectedRoutes>
                                      }  />
          <Route path="/logout" element={
                                      <ProtectedRoutes>
                                        <Logout/>
                                        </ProtectedRoutes>
                                      }  />                                      
          <Route path="*" element={<h1>Page Not Found</h1>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
