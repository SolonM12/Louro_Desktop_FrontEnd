import React, { useContext, useEffect } from 'react'
import style from '../modules/home.module.css'
import { DataContext } from './Index'

export const Home = () => {
  
  // Setando useContext
  const {data, reload, setReload} = useContext(DataContext)
  
  //Chamando o UseEffect
  useEffect(()=>{
    setReload(prev=>prev+1)
  },[]);

  return (
    <>
    <section className={style.note}>
        <h2>
            ATUALIZAÇÃO 0.1 A
        </h2>
            <p>
                Foi iniciada a primeira grande atualização do aplicativo! Segue abaixo as novas funcionalidades <br /> 
                <br />
                <span>Mudança nos botões dos menus de OS. Avancar e voltar etapa agora foram resumidos a setas no canto superior direito.
                  <br />
                  No lugar dos antigos agora terão novas funcionalidades que irão passar a funcionar a partir das próximas atualizações. No momento,
                  o unico botão funcional é o de "Adicionar Orçamento" que é onde se baseiam as grandes mudanças nessa versão</span> 
                <br /> 
                <span><strong>Criação de Orçamento:</strong> A nova função de criação de orçamento traz grandes adições, embora ainda incompleta, é capaz de criar reservas de 
                itens para cada Ordem de Serviço. Que podem ser visualizadas na nova aba de ALMOXARIFADO</span>
                <br /> <strong>Aba de Almoxarifado:</strong> A nova aba de almoxarifado conta com duas divisões, a primeira Estoque, e a segunda Reservas. A parte de estoque deverá ser continuada uma vez que 
                o almoxarifado tenha sido contado por completo, assim o desenvolvedor poderá adicionar os produtos que a empresa possui, ao contrario desta, a aba de Reservas
                 permite que você visualize cada orçamento de cada OS individualmente, depois de cadastrado.
                <br />Notas de atualizações futuras <br />
                <br />
                Futuramente será possível: imprimir relatórios, Adicionar fotos, Imprimir Orçamentos, Registrar testes, Acompanhar fluxo de itens, registrar atividade de funcionários entre outras grandes funcionalidades que aguardam essa versão.
                <br /> Deixo meu sinceros agradecimentos por me permitir realizar esse projeto, e fico feliz de ver ele crescendo cada vez mais!
                <br /> No mais aproveitem o app. :D<br />ASS.: Dev. SOLONCY MOURA
            </p>
    </section>
    <section className={style.note}>
        <h2>
          Bom dia || Muito foda
        </h2>
        <p>
          Testando em tempo real minha habilidade como programador 
        </p>
    </section>
    Muito interessante legal, divertido.
</>
  )
}
