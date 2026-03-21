import { StrictMode } from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Index } from './pages/Index.jsx'
import { Motores } from './pages/Motores.jsx'
import { Producao } from './pages/producao.jsx'
import { Home } from './pages/Home.jsx'
import { Almoxarifado } from './pages/Almoxarifado.jsx'

createRoot(document.getElementById('root')).render(
<BrowserRouter>
  <Routes>
    <Route path='/' element={<Index/>}>
      <Route path='/' element={<Home/>}/>
      <Route path='motores' element={<Motores/>}/>
      <Route path='producao' element={<Producao/>} />
      <Route path='almoxarifado' element={<Almoxarifado/>} />
    </Route>
  </Routes>
</BrowserRouter>
)
