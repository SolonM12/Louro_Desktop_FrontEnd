import React, { useState , useContext, useEffect} from 'react'
import { AlmxContext } from './Index.jsx'
import style from '../modules/estoque.module.css'
export const Estoque = () => {
  //essa variavel guarda infos dos forms
        const [formulario, setFormulario] = useState({
      codigo:'',
      nome:'',
      quantidade:''
    })
    // essa puxa os dados do usecontext
    const almx =useContext(AlmxContext)
    //essa 
    const [produtos, setProdutos] = useState([])
    // essa verifica se o elemento ja existe para saber se vai ser um put ou um post
    const adicao = almx.find(ele => ele.codigo === parseInt(formulario.codigo)|| ele.nome === formulario.nome)
    console.log('Encontrado o elemento:',adicao)
    console.log('O array retorna:',almx)
    useEffect(() => {
    if (almx && Array.isArray(almx)) {
        setProdutos(almx)
    }
    }, [almx])
    const Submit = async (subdados)=>{  
    if(almx.some(ele=> ele.nome === formulario.nome || ele.codigo === parseInt(formulario.codigo))){
        try{
          const atualizando = {...subdados, id:adicao?.id}
          console.log(subdados)
          const response = await fetch( `http://localhost:5000/almx`,{
            method:'PUT',
            headers:{'Content-type':'application/json'},
            body: JSON.stringify(atualizando)
          })
          const data =await response.json();
          if(!response.ok){
            console.log('Status:', response.status)
            console.log('Body:', data)
            throw new Error(data.error|'Erro ao atualizar produto')
          }
          console.log(`Produto atualizado:`,atualizando)
        }catch(error){console.log(error)}
    }
    else{

      try{
        const novoProduto = {...subdados}
        const response = await fetch('http://localhost:5000/almx',{
          method: 'POST',
          headers: {'Content-type':'application/json'},
          body: JSON.stringify(novoProduto)
        })
            const data =await response.json();
            if(!response.ok){
                throw new Error(data.error || 'Erro ao cadastrar Produto');
            }
            console.log("Produto cadastrado:",novoProduto)
        }catch(error){
            console.error('Erro:', error);
            throw error;
        }
      }
    }
    const handleSubmit = (e)=>{
         e.preventDefault()
         Submit(formulario)
         setProdutos([...produtos, formulario])
       }
return (
    <div>
       <div className={style.inserir}>
  <div className={style.Label}>
    <label htmlFor="codigo" className={style.numero}>Código</label>
    <label htmlFor="nome" className={style.nome}>Nome do produto</label>
    <label htmlFor="qtde" className={style.qtde}>Quantidade</label>
  </div>  

  <form className={style.entradas} onSubmit={handleSubmit}>
    <input
      type="number"
      name="codigo"
      id="codigo"
      placeholder="Código do produto"
      onChange={(e) => setFormulario({ ...formulario, [e.target.name]: e.target.value })}
    />

    <input
      className={style.nome}
      type="text"
      name="nome"
      id="nome"
      placeholder="Insira o nome do produto"
      onChange={(e) => setFormulario({ ...formulario, [e.target.name]: e.target.value })}
    />

    <input
        className={style.qtde}
      type="number"
      name="quantidade"
      id="qtde"
      placeholder="Quantidade"
      onChange={(e) => setFormulario({ ...formulario, [e.target.name]: e.target.value })}
    />

    <button type="submit">Enviar</button>
  </form>
</div>

      <table style={{ width: '80%', borderCollapse: 'collapse' , margin:'auto', textAlign:'center'}} border={'1px'}>
        <thead>
          <tr>
            <th>Código</th>
            <th>Produto</th>
            <th>Qtde</th>
            <th>Reservado</th>
            <th>Estoque real</th>
            <th>Qtde min.</th>
          </tr>
        </thead>
        <tbody>
        {produtos.length > 0 ?(
            produtos.map((item, index) => (
            <tr key={index}>
                <td>{item.codigo}</td>
                <td>{item.nome}</td>
                <td>{item.quantidade || ''}</td>
                <td>{item.reservado || ''}</td>
                <td>{item.estoqueReal || ''}</td>
                <td>{item.qtdeMin || ''}</td>
            </tr>
            ))
        ) : (
            <tr>
            <td colSpan={6}>Carregando produtos...</td>
            </tr>
        )}
        </tbody>
      </table>
    </div>
  )
}
