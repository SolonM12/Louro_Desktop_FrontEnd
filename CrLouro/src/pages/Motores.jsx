import React, {useState, useEffect, useContext} from 'react'
import { DataContext } from './Index'
import { Cards } from '../components/Cards'
import { OsMenu } from '../components/OsMenu'
import { Filter } from '../components/Filter'
import { Sorter } from '../components/Sorter'
import style from '../modules/motores.module.css'

export const Motores = () => {
  
      // Resgatando o DataContext
      const {data, reload, setReload} = useContext(DataContext);

    //Chamando o UseEffect
    useEffect(()=>{
      setReload(prev=>prev+1)
    },[]);
    // Definindo as Variáveis
    const [carregarOs, setCarregarOs] = useState(null);
    const [busca, setBusca] = useState('');
    const [cards, setCards] = useState([]);
    const [abrir, setAbrir] = useState(false)
    const [selectedOS, setSelectedOS] = useState(null)
    // Descrevendo por que é interessante: isLoading é um estado Boolean,
    // resultado de uma expressão booleana a partir do fato de dados ser ou não um array!
    const Loaded = (Array.isArray(data)&&Array.isArray(data[0]));
    
    // Definindo as funções
   
      const abrirMenu=(os=null)=>{
        setAbrir(true)
        setSelectedOS(os)
    }
    const fecharmenu =() =>{
      setAbrir(false)
  }
    // Chamando o UseEffect
    useEffect(() => {
      if (Array.isArray(data) && Array.isArray(data[0])) {
        setCards(data[0]);
      }
    }, [data]);
    //Pesquisa dinâmica com UseEffect
    useEffect(() => {
      
      if (!Array.isArray(data) || !Array.isArray(data[0])) return;
      if (busca.length < 2) {
        setCards(data[0]);
      } else {
        const buscaLower = busca.toLowerCase();
        setCards(data[0].filter((ele) =>
          Object.values(ele).some(val =>
            val?.toString().toLowerCase().includes(buscaLower)
          )
        ));
      }
    }, [busca, data]);
    // Renderização condicional caso os dados não estejam carregados. 
    if (!Loaded){
        return <p>Carregando dados...</p>
    };

  return (
    <>
        <div className={style.filtro}>
            <Filter
            setCards={(cards)=>setCards(cards)} data={data[0]}/>
          <div className={style.pesquisa}>
          <input
              type="search"
              onChange={(e) => setBusca(e.target.value)}
              value={busca}
              placeholder="Pesquisar..."
              />
            <button>
              🔎
            </button>
          </div>
            <Sorter data={data[0]} setCards={setCards} />
        </div>
          {abrir && (
              <OsMenu 
                key={selectedOS?.id}
                fecharmenu={fecharmenu}
                Os={selectedOS}
                abrir={abrir} 
                setAbrir={setAbrir}
              />
            )}
        <div className={style.painel}>
            {cards.map((OS) => {
            const emoji = OS.status === 'concluido' ? '✅' : '';
            return (
                <Cards
                key={OS.id}
                Os={{...OS, emoji}} // <-- adiciona o emoji diretamente na prop Os
                abrirMenu={(os)=>abrirMenu(os)}
                />
            );
            })}
        </div>
    </>
  )
}

{/*
    
BUSCA DINÂMICA COM USEEFFECT

    useEffect(() => {
  if (busca.length < 2) {
    setCards(data[0]);
  } else {
    setCards(data[0].filter((ele) => {
      const buscaLower = busca.toLowerCase();
      return (
        ele.cliente?.toLowerCase().includes(buscaLower) ||
        ele.status?.toLowerCase().includes(buscaLower) ||
        ele.OS?.toString().includes(busca) ||
        ele.marca?.toLowerCase().includes(buscaLower) ||
        ele.serie?.toLowerCase().includes(buscaLower) ||
        ele.carcaca?.toLowerCase().includes(buscaLower) ||
        ele.potenciacv?.toString().includes(busca) ||
        ele.potenciakw?.toString().includes(busca) ||
        ele.polos?.toString().includes(busca) ||
        ele.rpm?.toString().includes(busca) ||
        ele.tensao?.toString().includes(busca) ||
        ele.corrente?.toString().includes(busca) ||
        ele.isol?.toLowerCase().includes(buscaLower) ||
        ele.ip?.toString().includes(busca)
      );
    }));
  }
}, [busca, data]);

--------------------------------------------------------------

<input
  type="search"
  onChange={(e) => setBusca(e.target.value)}
  value={busca}
  placeholder="Pesquisar..."
/>

-----------------------------------------------------------------------------------------------
TROQUE A FUNÇÃO PESQUISAR PELO USEEFFECT E SUBSTITUA O INPUT, ISSO FARÁ UMA PESQUISA DINÂMICA    
    */}



{/*AQUI FICARÁ SALVO O MODO DE PESQUISA TRADICIONAL CASO ALGUÉM PREFIRA
 --------------------------------------------------------------------------
  const pesquisar =()=>{
        if (busca == '' || busca.length < 2){
          setCards(data[0])
        }
        else{
          setCards(data[0].filter((ele) => {
            // Convertendo todos os campos para minúsculas antes de comparar
            const buscaLower = busca.toLowerCase();
            return (
              ele.cliente?.toLowerCase().includes(buscaLower) ||
              ele.status?.toLowerCase().includes(buscaLower) ||
              ele.OS?.toString().includes(busca)|| ele.marca?.toLowerCase().includes(buscaLower) ||
              ele.serie?.toLowerCase().includes(buscaLower) ||
              ele.carcaca?.toLowerCase().includes(buscaLower) ||
              ele.potenciacv?.toString().includes(busca) ||
              ele.potenciakw?.toString().includes(busca) ||
              ele.polos?.toString().includes(busca) ||
              ele.rpm?.toString().includes(busca) ||
              ele.tensao?.toString().includes(busca) ||
              ele.corrente?.toString().includes(busca) ||
              ele.isol?.toLowerCase().includes(buscaLower) ||
              ele.ip?.toString().includes(busca)// A busca por OS pode ser feita diretamente sem conversão
              );
            })
          );
        }
      };
----------------------------------------------------------------- 
  <input type="search" name="" id="" placeholder='Pesquisar Motor...'
              onChange={(e) => {
                  const value = e.target.value;
                  setBusca(value);
                  if (value.length < 2) pesquisar();
              }}          
            />
            <button onClick={()=>pesquisar()}>
              🔎
            </button>
  */}