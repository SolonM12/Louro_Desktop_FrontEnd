import React, { useState } from 'react'
import {Estoque} from './Estoque.jsx'
import Reservas from './Reservas.jsx'

import style from '../modules/almoxarifado.module.css'

export const Almoxarifado = () => {
    const [aba, setAba] = useState('Estoque')
    return (
    <>
        <nav className={style.navegar}>
            <button onClick={()=>setAba('Estoque')}>Estoque</button>
            <button onClick={()=>setAba('Motores')}>Reservas</button>
        </nav>
        {aba ==='Estoque'&& <Estoque/>}
        {aba ==='Motores'&& <Reservas/>}
    </>
  )
}
