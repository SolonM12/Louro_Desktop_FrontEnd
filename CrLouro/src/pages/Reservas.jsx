import {React, useContext, useState, useEffect} from 'react'
import {Bloco} from '../components/Bloco.jsx'
import style from '../modules/reserva.module.css'
import { OrcContext } from './Index.jsx'
import Orcameto from '../components/Orcameto.jsx'
const Reservas = () => {
  const orc = useContext(OrcContext)
  const [reserva, setReserva] = useState([])

  useEffect(() => {
      if (orc && Array.isArray(orc)) {
          setReserva(orc)
      }
      }, [orc])
  return (
    
    <div className={style.quadro}>
      {reserva.map((orcamento)=>(
        <Bloco key={orcamento.id}
        OS={orcamento.os}
        itens={orcamento.itens}/>
      ))}

    </div>
  )
}
export default Reservas