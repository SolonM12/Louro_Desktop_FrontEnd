import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  // Lista de horários desejados
const horariosDesejados = ["2M45", "4M56", "6M23", "2M23", "7M4", "7T23", "7M23", "5M45",'7T45','6T12', '7T1'];

// Função para verificar se um texto contém algum horário da lista
function contemHorarioDesejado(texto) {
    return horariosDesejados.some(horario => texto.includes(horario));
}

// Itera por todas as linhas da tabela
document.querySelectorAll("tr").forEach(tr => {
    const tds = tr.querySelectorAll("td");
    if (tds.length < 6) return;

    const horarioLabel = tds[5].innerText;
    const nomeLabel = tds[4].querySelector("label");

    if (contemHorarioDesejado(horarioLabel)) {
        nomeLabel.style.textDecoration = "line-through";
        nomeLabel.style.color = "red";
    }
});


  return (
    <><td width="11%" style="font-size: xx-small">
    <label for="cc_227t_01s_1º NívelCHK">Turma 01</label>
  </td>
        





      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
