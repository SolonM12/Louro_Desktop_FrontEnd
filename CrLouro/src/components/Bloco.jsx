import React from 'react'
import style from '../modules/bloco.module.css'
export const Bloco = ({OS, itens}) => {
  return (
    <div>
        <div className={style.cabeca}>OS: {OS.toString().padStart(4,'0')}</div>
        <div className={style.corpo}>
              {JSON.parse(itens).map((itens)=>{return <p className={style.itens}> {itens.nome.charAt(0).toUpperCase() +itens.nome.slice(1).toLowerCase() } {'('+itens.qtde+')'} </p>})}
        </div>
    </div>
  )
}
