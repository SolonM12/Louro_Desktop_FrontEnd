import React from 'react'
import style from '../modules/cards.module.css'

export const Cards = ({Os, abrirMenu}) => {
    
    if (!Os){
        return <p>Erro: nenhum dado recebido.</p>
    }

  return (
    <>
        <div className={style.card}>
        <p className={style.mostrar}>{Os.OS ? `${(Os.OS).toString().padStart(4,'0')} | ${Os.cliente}` : "OS não encontrado"}</p> {/* Verifica se Os.OS existe */}
        <p className={style.emoji}>{Os.emoji || ''}</p>
        <button className={style.botao} onClick={()=>abrirMenu(Os)}>Ver</button>
        </div>
    </>
  )
}
