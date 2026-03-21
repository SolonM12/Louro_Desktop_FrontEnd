import React, {useContext, useEffect, useState} from 'react'
import { DataContext } from './Index'
import { Listas } from '../components/Listas'
import style from '../modules/producao.module.css'

export const Producao = () => {


    // Resgatando data
    const {data, reload ,setReload} = useContext(DataContext)
    
    //Chamando o UseEffect
      useEffect(()=>{
        setReload(prev=>prev+1)
      },[]);

    //Definindo Variáveis
    const [listas, setListas] =useState([])
    const Loaded = (Array.isArray(data)&&Array.isArray(data[1]));
    //Chamando o useeffect
    useEffect(()=>{
        if (Loaded){
            setListas(data[1])
        }},[data])

    // Renderização condicional caso os dados não estejam carregados. 
    if (!Loaded){
        return <p>Carregando dados...</p>
    };

    return (
    <>
        <div className={style.listas}>
            {listas.map((ele, idx)=>(
                <Listas etapa={ele} key={idx} R={setReload}/>
            ))}
        </div>
    </>
  )
}
