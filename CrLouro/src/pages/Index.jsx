import React,{useEffect, useState, createContext} from 'react'
import style from '../modules/index.module.css'
import { Outlet, NavLink, useLocation } from 'react-router-dom'

// Aqui declaro a variável que vai passar os dados para os componentes filhos
export const DataContext = createContext();

export const AlmxContext = createContext()
export const OrcContext = createContext()

export const Index = () => {
    // Setando as variáveis que serão usadas em todo o escopo da aplicação
    const [data, setData] = useState([])
    const [almx, setAlmx] = useState([])
    const [orc, setOrc] = useState([])
    // A variavel reload com useeffect vai fazer com que a requisição GET seja refeita sempre que o componente mudar.
    const [reload, setReload] = useState([])
    useEffect(()=>{
        fetch('http://localhost:5000/banco')
        .then((res)=>res.json())
        .then((dados)=>{console.log('Dados de OS recebidos:',dados);setData(dados);})
        .catch((error)=>{
            return(<h1>Erro não foi possível renderizar. <br /> ERRO:{error}</h1>)})

        fetch('http://localhost:5000/almx')
        .then((res)=>res.json())
        .then((dados)=>{console.log('Dados de almoxarifado recebidos:',dados);setAlmx(dados)})
        .catch((error)=>{
            return(<h1>Erro não foi possivel coletar os dados do almoxarifado <br />ERRO:{error}</h1>)})

        fetch('http://localhost:5000/orcamento')
        .then((res)=>res.json())
        .then((dados)=>{console.log('Dados de orcamentos recebidos:',dados);setOrc(dados)})
        .catch((error)=>{
            return(<h1>Erro não foi possivel coletar os dados dos orçamentos <br />ERRO:{error}</h1>)}
        )
    },[reload])

    const location = useLocation();
    const pageTitles = {
        '/': 'Página Inicial',
        '/producao': 'Produção',
        '/motores': 'Motores',
    };
    const title = pageTitles[location.pathname] || 'Titulo teste'
  return (
    <>
        <div className={style.corpo}>
            <div className={style.cabecalho}>
                <img src="/static/Louro-LOGO-white.png" className={style.logo} alt="Logo" />
                <h1>CRM LOURO</h1>
            </div>
            <div className={style.main}>
                <div className={style.sidebar}>
                    <div className={style.perfil}>
                        <p>BEM VINDO <br /> Usuário</p>
                    </div>
                    <nav className={style.naveg}>
                        <NavLink to={'/'}>Home</NavLink>
                        <NavLink to={'/producao'}>Producão</NavLink>
                        <NavLink to={'/motores'}>Motores</NavLink>
                        <NavLink to={'/almoxarifado'}>Almoxarifado</NavLink>
                    </nav>
                    <span className={style.versao}>Versão 0.1.0 {'(Alpha)'}</span>
                </div>
                <div className={style.outlet}>
                    <h2>
                        {title}
                    </h2>
                    <div className={style.overflow}>
                    <OrcContext.Provider value={orc}>
                        <AlmxContext.Provider value={almx}>
                            <DataContext.Provider value={{data, reload, setReload}}>
                                <Outlet/>
                            </DataContext.Provider>
                        </AlmxContext.Provider>    
                    </OrcContext.Provider>
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}
