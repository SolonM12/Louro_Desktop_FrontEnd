import React, { useState } from "react";
import style from "../modules/filter.module.css";

export const Filter = ({ data, setCards }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);

  // Filtrar ao clicar na opção
  const handleFilter = (campo, valor) => {
    const filtrados = data.filter((item) => item[campo] === valor);
    setCards(filtrados);
    setShowMenu(false); // Fecha o menu após aplicar o filtro
  };

  const camposPermitidos = ["cliente", "status", "marca", "potenciacv", "potenciakw", 'numPolos', "tensao", 'carcaca','tipo'];
  // Gera os valores únicos de cada campo na hora da renderização
const getValoresUnicos = () => {
  const valores = {};
  data.forEach((item) => {
    camposPermitidos.forEach((key) => {
      const value = item[key];
      if (!valores[key]) valores[key] = new Set();
      valores[key].add(value);
    });
  });
  return valores;
};

  

  const filtros = getValoresUnicos();

  return (
    <div className={style.menu} onMouseLeave={() => setShowMenu(false)}>
      <button className={style.menubtn} onClick={() => setShowMenu(!showMenu)}>
        Filtrar por
      </button>

      {showMenu && (
        <ul className={style.menulist}>
          {Object.entries(filtros).map(([campo, valores]) => (
            <li
              key={campo}
              onMouseEnter={() => setActiveSubmenu(campo)}
              onMouseLeave={() => setActiveSubmenu(null)}
            >
              {formatarNomeCampo(campo)}
              {activeSubmenu === campo && (
                <ul className={style.submenu}>
                  {[...valores].map((valor, index) => (
                    <li key={index} onClick={() => handleFilter(campo, valor)}>
                        {(typeof valor === "object" ? JSON.stringify(valor) : valor)?valor:'indefinido'}
                    </li>
                    ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

// Nomes mais amigáveis
const formatarNomeCampo = (campo) => {
  const nomes = {
    cliente: "Cliente",
    status: "Etapa",
    OS: "Número da OS",
    marca: "Marca",
    serie: "Série",
    carcaca: "Carcaça",
    potenciacv: "Potência (CV)",
    potenciakw: "Potência (kW)",
    numPolos: "Polos",
    rpm: "RPM",
    tensao: "Tensão",
    corrente: "Corrente",
    isol: "Isolamento",
    ip: "IP",
    tipo:"Tipo de equipamento"
  };
  return nomes[campo] || campo;
};
