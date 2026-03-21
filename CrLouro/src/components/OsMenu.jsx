import React, {useState, useContext, useEffect} from 'react'
import { DataContext } from '../pages/Index'
import style from '../modules/osmenu.module.css'
import Orcameto from './Orcameto';

//Fecharmenu: Função que desliga abrir. Os: Ordem de serviço selecionada. e: etapa da ordem de Serviço selecionada
export const OsMenu = ({fecharmenu, abrir,setAbrir, Os, e}) => {
    
    const {data, reload, setReload} = useContext(DataContext);
    // Definindo variáveis
    const [etapa, setEtapa] = useState(Os?Os.status:null)
    const [editar, setEditar] = useState(false)
    const [entrada, setEntrada] = useState(Os?Os.status:null)
    const [ver, setVer] = useState(true)
    const [showOs, setShowOs] = useState(Os?Os:null)
      const [registro, setRegistro] = useState(false)
    const [ligado, setLigado] = useState(true)
    //A variável abaixo só existe pra estilizar a caixa de seleção
    const [selected, setSelected] = useState(""); 
    
  const isPlaceholder = selected === "";

  //*Nota: para adicionar uma nova coluna de dados Você deve ajustar:
  // **osData, Formulário, placa de dados, UseEffect e Adicionar a coluna no banco é claro,
    const [osData, setOsData] = useState({

      id: '',
      OS: '',
      cliente: '',
      tag:'',
      status: '',
      marca: '',
      material:'',
      serie: '',
      carcaca: '',
      potenciacv: '',
      potenciakw: '',
      numPolos: '',  // Mantenha esse nome no estado
      rpm: '',
      tensao: '',
      corrente: '',
      ligacao:'',
      isol: '',
      tipo:'',
      ip: '',        // Mude para number se necessário
      Caixa: '',
      Cor: '',
      data_entrada: '',
      data_saida: '',
      nf_entrada:'',
      nf_saida:''
  });
    // Definindo as funções

    //Essa formata a data Para corrigir o erro do dia atrasado
    const formatDate = (dateStr) => {
      const date = new Date(dateStr);
      const timezoneOffset = date.getTimezoneOffset() * 60000;
      return new Date(date.getTime() - timezoneOffset).toISOString().slice(0, 10);
    };
    
    // Esta muda o estado da Etapa
    const NextPrev = (a)=>{
        let index = data[1].indexOf(Os.status);
        if (index !== -1){
            if(a ==='next'&& index +1 <data[1].length){
               Os.status = data[1][index + 1];
               setEtapa(Os.status)
            }
            else if (a==='previous'&& index - 1>=0){
                Os.status = data[1][index - 1];
                setEtapa(Os.status);
            }
            return
        }
        if (Os.status === 'concluido'){
            if (a==='previous'){
                Os.status = data[1][data[1].length - 1];
                setEtapa(Os.status);
            }
          }
        // Pro caso de Haver alterações na lista de etapas
        else if (!(data[1].includes(Os.status))||Os.status !== 'concluido'){
          Os.status =data[1][0]
          setEtapa(Os.status)
        }
        setReload(prev =>prev+1)

    }

    // Marca a etapa como concluido
    const Concluir = ()=>{
        Os.status = 'concluido'
        setEtapa(Os.status)
    }
    // Cuida de fechar a aba orçamento
      function fechar(){
    setRegistro(false)
  }
    // Essa muda o titulo do botão de acordo com a etapa
    function tituloBotão(){
      if(Os && Os.status){
        switch (Os.status){
            case 'coleta':
              return 'adicionar fotos'; 

            case 'entrada do equipamento':
              return 'adicionar fotos';

            case 'desmontagem/Ensaios iniciais':
              return 'adicionar testes';

            case 'relatório Técnico/Comercial':
              return 'Fazer Orçamento';

            case 'aguardando aprovação':
              return null;

            case 'aprovados':
              return null;

            case 'compras':
              return 'status de compras';

            case 'Rebobinamento/Rejuvenecimento':
              return 'Anexo dados bobinado';

            case 'montagem':
              return 'Relatar montagem';

            case 'ensaios finais':
              return 'Adicionar testes finais';

            case 'pintura':
              return null;

            case 'finalizado':
              return 'Adicionar fotos';

            case 'entregue sem faturar':
              return 'Anexar Romaneio';

            case 'entregue faturado':
              return 'Anexar NF';

            default:
              return 'etapa desconhecida';
      }}else return
    }
    const textoBotao= tituloBotão()

    // condiciona a função do botão
      function handleClick() {
    if (textoBotao === 'Fazer Orçamento') {
      setRegistro(true);
      console.log(ligado)
    } 
    else{
   
      
    }}

    //Faz a requisição POST usando o estado de osData
    const subAdd = async (subdados) => {
      try {
          // Normaliza numPolos para numpolos
          const dadosParaEnviar = {
              ...subdados,
              status: e
          } 
  
          const response = await fetch('http://localhost:5000/banco', {
              method: 'POST',
              headers: {'Content-type':'application/json'},
              body: JSON.stringify(dadosParaEnviar)
          });
  
          const data = await response.json();
          
          if (!response.ok) {
              if (data.code === 'os_duplicada') {
                  throw new Error(`Esta OS já existe: ${dadosParaEnviar.OS}`);
              }
              throw new Error(data.error || 'Erro ao cadastrar OS');
          }
          console.log("Dados enviados:",dadosParaEnviar)
          fecharmenu();
          setReload(!reload);
          return data;
      } catch (error) {
          console.error('Erro:', error);
          alert('A OS que você tentou inserir já existe',error.message);
          throw error;
      }
  };
    //Faz a requisição PUT usando o estado de osData
    const subEdit = async (subdados)=>{
        const novosDados = Object.fromEntries(
            Object.entries(subdados).filter(([_, v]) => v !== '')
        );
        try{
            const response = await fetch('http://localhost:5000/banco', {
                method: 'PUT',
                headers: {'Content-Type':'application/json'},
                body: JSON.stringify(novosDados)
                })
                if (response.ok){
                  setReload(prev => prev + 1);
                  setEditar(false)
                    setVer(true)
                  setShowOs({...Os, ...novosDados})
                  console.log(`Ateração: ${Os}`)
                    // console.log('Dados editados:', novosDados)
                }
                else{
                  window.alert(`Houve um ERRO na requisição: ${response.status} ${response.statusText}`)
                }
        } catch(error){
            console.error('Erro ao atualizar dados:', error)
        }
    }

    //Faz a requisição DELETE usando o estado de osData
    const subDelete = async (index)=>{
        try{
            const response = await fetch('http://localhost:5000/banco',
                {
                    method:'DELETE',
                    headers:{
                        'Content-Type':'application/json'
                    },
                    body: JSON.stringify({id:index})
                }
            )
            if(response.ok){  
                fecharmenu()
                setReload(prev => prev + 1)
            }
            else{
                console.error('Houve um erro:', response.status)
            }
        }catch(error){
            console.error('Houve um erro:',error)
        }
    }
    //Faz a requisição post para ORÇAMENTO
    const onSave= async (dados) =>{
      try{
        const response = await fetch('http://localhost:5000/orcamento'
          ,{
            method:"POST",
            headers:{
              'Content-Type':'application/json'
            },
            body: JSON.stringify({...dados})
          })
          if(response.ok){
            fechar()
            setReload(prev=>prev+1)
          }
          else{console.error('Houve um erro ao tentar acessar os orçamentos.', error)}
      }catch(error){
        console.error('Houve um erro ao salvar o orcamento:',error)
      }

    }
    //Seta osData com os valores dos input e da etapa
    const handleChange = (e)=>{
        const {name, value} = e.target;
        setOsData((prevState)=>({
            ...prevState,
            [name]:value,
        }));
    };

    //Diferente entre Post e Put e envia os dados para o Backend
    const handleSubmit = async (e)=>{
        e.preventDefault();
        if (!osData.OS) {
          alert("O número da OS é obrigatório!");
          return;
      }
        const dadosAtualizados={...osData, status:etapa};
        if(editar){
           await subEdit(dadosAtualizados);
        }
        else{
            await subAdd(dadosAtualizados);
        }
        console.log('Dados enviados:',dadosAtualizados)
    }

    // Chamando UseEffect
    useEffect(() => {
      if (editar && Os) {
          setOsData({
              id: Os.id ||'',
              OS: Os.OS || '',
              cliente: Os.cliente || '',
              tag: Os.tag ||'',
              status: Os.status ||etapa|| '',
              marca: Os.marca || '',
              serie: Os.serie || '',
              material: Os.material||'',
              carcaca: Os.carcaca || '',
              potenciacv: Os.potenciacv || '',
              potenciakw: Os.potenciakw || '',
              numPolos: Os.numPolos || '',  // Corrigido para numPolos
              rpm: Os.rpm || '',
              tensao: Os.tensao || '',
              tipo: Os.tipo||'',
              corrente: Os.corrente || '',
              ligacao: Os.ligacao ||'',
              isol: Os.isol || '',
              ip: Os.ip || '',
              Caixa: Os.Caixa || '',
              Cor: Os.Cor || '',
              data_entrada: Os.data_entrada || '',
              data_saida: Os.data_saida || '',
              nf_entrada: Os.nf_entrada||'',
              nf_saida: Os.nf_saida||''
          });
          console.log('DADOS:',osData)
      }
  }, [editar, Os]);
  return (
    <div className={style.container}>
        {(Os&& ver)&&(
          <div className={style.info}>
            <div>
              <h3>
               <button className={style.anexo} onClick={() => NextPrev('previous')}>◀</button>
               <button className={style.anexo}onClick={()=>{NextPrev('next'); if (Os.status === 'entregue faturado') Concluir();}}>▶</button>
                Etapa: {etapa}
                <button className={style.fechar} onClick={()=>{setReload(prev=>prev+1);setEtapa(e);fecharmenu();}}>X</button>
              </h3>
            </div>
            <div className={style.conteudo}>
              <div className={style.titulos}>
                <h3>OS: {showOs?.OS.toString().padStart(4,'0') || <span style={{ color: 'red' }}>indefinido</span>}</h3>
                <h3>
                  Cliente:{" "}
                  {showOs?.cliente ? showOs.cliente.toUpperCase() : <span style={{ color: 'red' }}>indefinido</span>}
                </h3>
                <h3>TAG: {showOs?.tag || <span style={{ color: 'red' }}>indefinido</span>}</h3>
              </div>
              <div className={style.placa}>
                <h3>Marca: {showOs?.marca || <span style={{ color: 'red' }}>indefinido</span>}</h3>
                <h3>Número de Série: {showOs?.serie || <span style={{ color: 'red' }}>indefinido</span>}</h3>
                <h3>Material: {showOs?.material || <span style={{ color: 'red' }}>indefinido</span>}</h3>
                <h3>Carcaça: {showOs?.carcaca || <span style={{ color: 'red' }}>indefinido</span>}</h3>
                <h3>Tipo de equipamento: {showOs?.tipo || <span style={{ color: 'red' }}>indefinido</span>}</h3>
                <h3>
                  Potência (CV-KW):{" "}
                  {(showOs?.potenciacv || <span style={{ color: 'red' }}>indefinido</span>)}-
                  {(showOs?.potenciakw || <span style={{ color: 'red' }}>indefinido</span>)}
                </h3>
                <h3>Número de polos: {showOs?.numPolos || <span style={{ color: 'red' }}>indefinido</span>}</h3>
                <h3>Rpm: {showOs?.rpm || <span style={{ color: 'red' }}>indefinido</span>}</h3>
                <h3>Tensão: {showOs?.tensao || <span style={{ color: 'red' }}>indefinido</span>}</h3>
                <h3>Corrente: {showOs?.corrente || <span style={{ color: 'red' }}>indefinido</span>}</h3>
                <h3>Ligação: {showOs?.ligacao || <span style={{ color: 'red' }}>indefinido</span>}</h3>
                <h3>Isolamento: {showOs?.isol || <span style={{ color: 'red' }}>indefinido</span>}</h3>
                <h3>Índice de Proteção: {showOs?.ip || <span style={{ color: 'red' }}>indefinido</span>}</h3>
              </div>
              <h3>Cor: {showOs?.Cor || <span style={{ color: 'red' }}>indefinido</span>}</h3>
              <div className={style.extra}>
                <h3>Data de Entrada: {showOs?.data_entrada ?new Date(showOs.data_entrada).toLocaleDateString('pt-BR'): <span style={{ color: 'red' }}>indefinido</span>}</h3>
                <h4>NF de entrada: {showOs?.nf_entrada || <span style={{ color: 'red' }}>indefinido</span>}</h4>
                <h3>Data de Saída: {showOs?.data_saida ?new Date(showOs.data_saida  ).toLocaleDateString('pt-BR'):<span style={{ color: 'red' }}>indefinido</span>}</h3>
                <h4>NF de saída: {showOs?.nf_saida || <span style={{ color: 'red' }}>indefinido</span>}</h4>
              </div>
            </div>

            <div className={style.botoes}>
              <button type="button" >Ver anexos</button>
              <button type="button" disabled={!(tituloBotão()==='Fazer Orçamento')} onClick={handleClick} className={style.botao}>{tituloBotão()}</button>
            </div>
            <div className={style.savedit}>
              {entrada === Os.status ? (
                <button type="button" onClick={fecharmenu}>Sair</button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    const dadosAtualizados = { ...osData,id: Os.id, status: etapa };
                    subEdit(dadosAtualizados);
                    // console.log(`Foi mudado:`, dadosAtualizados)
                    fecharmenu();
                  }}
                >
                  Salvar e Sair
                </button>
              )}
              <button type="button" onClick={()=>{setEditar(true);setVer(false);}}>Editar</button>
            </div>
          </div>
          
        )}
        {(editar||!Os)&&(
          <div className={style.info}>
            <h3>
              <button className={style.fechar} onClick={()=>{setReload(prev=>prev+1);setEtapa(e);fecharmenu();}}>X</button>
            </h3>
            <form onSubmit={handleSubmit}>
              <div className={style.inputs}>
                <div>
                  <label htmlFor="OS">OS</label>
                  <input type="text" name="OS" id="OS" onChange={handleChange} placeholder={Os?.OS || osData.OS} />
                </div>
              
                <div>
                  <label htmlFor="cliente">Cliente</label>
                  <input type="text" name="cliente" id="cliente" onChange={handleChange} placeholder={Os?.cliente || osData.cliente} />
                </div>
              
                <div>
                  <label htmlFor="tag">TAG</label>
                  <input type="text" name="tag" id="tag" onChange={handleChange} placeholder={Os?.tag || osData.tag} />
                </div>
              
                <div>
                  <label htmlFor="marca">Marca</label>
                  <input type="text" name="marca" id="marca" onChange={handleChange} placeholder={Os?.marca || osData.marca} />
                </div>
              
                <div>
                  <label htmlFor="tipo">Tipo de Equipamento</label>
                  <input type="text" name="tipo" id="tipo" onChange={handleChange} placeholder={Os?.tipo || osData.tipo} />
                </div>

                <div>
                  <label htmlFor="serie">Número de Série</label>
                  <input type="text" name="serie" id="serie" onChange={handleChange} placeholder={Os?.serie || osData.serie} />
                </div>
              
                <div>
                  <label htmlFor="material">Número do Material</label>
                  <input type="text" name="material" id="material" onChange={handleChange} placeholder={Os?.material || osData.material} />
                </div>
              
                <div>
                  <label htmlFor="carcaca">Carcaça</label>
                  <input type="text" name="carcaca" id="carcaca" onChange={handleChange} placeholder={Os?.carcaca || osData.carcaca} />
                </div>
              
                <div>
                  <label htmlFor="potenciacv">Potência CV</label>
                  <input type="text" name="potenciacv" id="potenciacv" onChange={handleChange} placeholder={Os?.potenciacv || osData.potenciacv} />
                </div>
              
                <div>
                  <label htmlFor="potenciakw">Potência KW</label>
                  <input type="text" name="potenciakw" id="potenciakw" onChange={handleChange} placeholder={Os?.potenciakw || osData.potenciakw} />
                </div>
              
                <div>
                  <label htmlFor="numPolos">Número de Polos</label>
                  <input type="text" name="numPolos" id="numPolos" onChange={handleChange} placeholder={Os?.numPolos || osData.numPolos} />
                </div>
              
                <div>
                  <label htmlFor="rpm">RPM</label>
                  <input type="text" name="rpm" id="rpm" onChange={handleChange} placeholder={Os?.rpm || osData.rpm} />
                </div>
              
                <div>
                  <label htmlFor="tensao">Tensão</label>
                  <input type="text" name="tensao" id="tensao" onChange={handleChange} placeholder={Os?.tensao || osData.tensao} />
                </div>
              
                <div>
                  <label htmlFor="corrente">Corrente</label>
                  <input type="text" name="corrente" id="corrente" onChange={handleChange} placeholder={Os?.corrente || osData.corrente} />
                </div>
              
                <div>
                  <label htmlFor="isol">Ligação</label>
                  <select name="ligacao" id="ligacao" value={selected} onChange={(e) =>{ setSelected(e.target.value);handleChange(e)}}
                   className={selected =="Y" || selected == "YY"|| selected == "△"|| selected == "△△"?style.selecioned:style.default}>
                    <option value='Default' hidden>{Os?.ligacao?Os.ligacao:'Selecionar'}</option>
                    <option value="Y">Y</option>
                    <option value="△">△</option>  
                    <option value="YY">YY</option>
                    <option value="△△">△△</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="isol">Isolamento</label>
                  <input type="text" name="isol" id="isol" onChange={handleChange} placeholder={Os?.isol || osData.isol} />
                </div>
              
                <div>
                  <label htmlFor="ip">Índice de Proteção (IP)</label>
                  <input type="text" name="ip" id="ip" onChange={handleChange} placeholder={Os?.ip || osData.ip} />
                </div>
              
                <div>
                  <label htmlFor="Cor">Cor</label>
                  <input type="text" name="Cor" id="Cor" onChange={handleChange} placeholder={Os?.Cor || osData.Cor} />
                </div>
              
                <div>
                  <label htmlFor="nf_entrada">NF de Entrada</label>
                  <input type="text" name="nf_entrada" id="nf_entrada" onChange={handleChange} placeholder={Os?.nf_entrada || osData.nf_entrada || ''} />
                </div>
              
                <div>
                  <label htmlFor="nf_saida">NF de Saída</label>
                  <input type="text" name="nf_saida" id="nf_saida" onChange={handleChange} placeholder={Os?.nf_saida || osData.nf_saida || ''} />
                </div>
                <div>
                  <label htmlFor="data_entrada">Data de Entrada</label>
                  <input type="date" name="data_entrada" id="data_entrada" onChange={handleChange} defaultValue={showOs?.data_entrada ? formatDate(showOs.data_entrada) : ''} />
                </div>
              
                <div>
                  <label htmlFor="data_saida">Data de Saída</label>
                  <input type="date" name="data_saida" id="data_saida" onChange={handleChange}defaultValue={showOs?.data_saida ? formatDate(showOs.data_saida) : ''} />
                </div>
              
              </div>
                <div className={style.botoes}>
                  <button type="submit" onClick={(e) => { handleSubmit(e);}}>
                    {editar ?  'Salvar Edição':'Adicionar card'}
                  </button>
                  <button type="button" style={{ background: 'red' }} onClick={() => {subDelete(Os.id);fecharmenu()}}>Excluir</button>
                </div>
              <div className={style.botoes}>
                {editar&& <button onClick={()=>{setEditar(false);setVer(true)}}>Voltar</button>}
                <button onClick={fecharmenu}>Fechar</button>
              </div>
            </form>  
          </div>        
        )}
        <Orcameto isOpen={registro} onClose={fechar} onSave={onSave} OS={Os}/>
    </div>
  )
      }
