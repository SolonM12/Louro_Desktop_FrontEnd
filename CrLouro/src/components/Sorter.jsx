import React, { useState } from 'react';
import style from '../modules/filter.module.css';

export const Sorter = ({ data, setCards }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [showSubmenu, setShowSubmenu] = useState(false);

  const camposOrdenaveis = ["OS", "data_entrada", "data_saida"];

  const handleSort = (campo) => {
    const sorted = [...data].sort((a, b) => {
      const valA = a[campo];
      const valB = b[campo];

      // Se for número
      if (!isNaN(valA) && !isNaN(valB)) {
        return parseFloat(valA) - parseFloat(valB);
      }

      // Se for data
      if (campo.includes("data")) {
        return new Date(valA) - new Date(valB);
      }

      // Se for string
      return String(valA).localeCompare(String(valB));
    });

    setCards(sorted);
    setShowMenu(false); // fecha o menu após ordenar
  };

  return (
    <div className={style.menu} onMouseLeave={() => setShowMenu(false)}>
      <button className={style.menubtn} onClick={() => setShowMenu(true)}>Ordenar por</button>
      {showMenu && (
        <ul className={style.menulist}>
          {camposOrdenaveis.map((campo) => (
            <li key={campo} onClick={() => handleSort(campo)}>
              {campo.charAt(0).toUpperCase() + campo.slice(1)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
