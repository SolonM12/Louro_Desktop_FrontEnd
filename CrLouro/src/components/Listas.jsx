import React,{useState, useContext} from 'react'
import { DataContext } from '../pages/Index';
import { Cards } from './Cards';
import { OsMenu } from './OsMenu';
import style from '../modules/listas.module.css'
export const Listas = ({etapa}) => {

    const {data, reload, setReload} = useContext(DataContext);
    //definindo as variáveis
    const [selectedOS, setSelectedOS] = useState(null)
    const [abrir, setAbrir] = useState(false)
    const Loaded = (Array.isArray(data)&&Array.isArray(data[0]));
    // Definindo as funções
    const abrirMenu=(os=null)=>{
        setAbrir(true)
        setSelectedOS(os)
    }
    const fecharmenu =() =>{
        setAbrir(false)
    }
    // Rederização condicional dos cards
    if (!Loaded){
        return <p>Carregando dados...</p>
    };

  return (
    <>
        <div className={style.lista}>
            <h3>{etapa}</h3>
            <div className={style.cardcontainer}>
                {data[0]
                .filter((OS) => OS.status === etapa)
                .map((OrdS) => (
                <Cards 
                    key={OrdS.id}
                    Os={OrdS}
                    abrirMenu={abrirMenu}
                />
                ))}
            </div>
            <button onClick={()=> {setAbrir(true);setSelectedOS(null)}}>+   Adicionar Cartão</button>
        </div>
        {abrir && (
        <OsMenu 
          key={selectedOS?.id}
          fecharmenu={fecharmenu}
          Os={selectedOS}
          abrir={abrir} 
          setAbrir={setAbrir}
          e={etapa}
        />
      )}
    </>
  )
}
