import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './Components/Navbar'
import { ThemeProvider } from './ThemeContext'
import Landing from './Pages/Landing/Landing'
import Login from './Pages/Auth/Login'
import Signup from './Pages/Auth/Signup'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import Arts from './Pages/Arts/Arts'
import Profile from './Pages/Profile/Profile'
import Community from './Pages/Community/Community'


const queryClient = new QueryClient();


function App() {

  return (
    <ThemeProvider>
      <BrowserRouter>
        <QueryClientProvider client={queryClient}>

          <Navbar />
          <Routes>
            <Route path='/' element={<Landing />} />
            <Route path='/login' element={<Login />} />
            <Route path='/signup' element={<Signup />} />
            <Route path='/arts' element={<Arts />} />
            <Route path='/profile' element={<Profile />} />
            <Route path='/community' element ={<Community/>}/>
            {/* <Route path='/home'>
              <Route path='/:user/profile'/>
              <Route path='/:user/cart'/>
              <Route path='/:user/chat'/>
              </Route> */}
          </Routes>
        </QueryClientProvider>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
