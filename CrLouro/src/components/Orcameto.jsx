import React, {  useContext, useState, useEffect } from 'react';
import {
  X, Plus, Trash2, FileText, User, Calendar, Omega, Clock4
} from 'lucide-react';
import styles from '../modules/orcamento.module.css';
import { AlmxContext } from '../pages/Index';


const Orcameto = ({ isOpen, onClose, onSave, OS }) => {
  //chamando useContext
  const almx = useContext(AlmxContext)
  //Definindo variáveis
  const [description, setDescription] = useState('');
  const [validUntil, setValidUntil] = useState('');
  const [ligacao, setLigacao] = useState('3 Cabos');
  const [opcoes, setOpcoes] = useState([])
  
  const [megometro, setMegometro] = useState({
    '30s': '', '1min': '', '10min': '', IP: '', IA: ''
  });
  
  const [miliohmimetro, setMiliohmimetro] = useState({});
  
  const [items, setItems] = useState([
    {
      id: '1',
      name: '',
      description: '',
      quantity: 1,
      unitPrice: 0,
      query: '',
      sugestoes: [],
    },
  ]);
  //Definindo funções
  const updateItem = (id, field, value) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };
  
  const handleQueryChange = (id, input) => {
    const sugestoes = input
    ? opcoes.map((opcao)=>opcao.nome).filter(opt => opt.toLowerCase().includes(input.toLowerCase()))
    : [];
    setItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, query: input,name : input, sugestoes } : item
      )
    );
  };
  
  const handleSelect = (id, value) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id
        ? { ...item, name: value, query: value, sugestoes: [] }
        : item
      )
    );
  };
  
  const addItem = () => {
    setItems(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        name: '',
        description: '',
        quantity: 1,
        unitPrice: 0,
        query: '',
        sugestoes: [],
      },
    ]);
  };
  
  const removeItem = (id) => {
    if (items.length > 1) {
      setItems(prev => prev.filter(item => item.id !== id));
    }
  };
  
  const calculateTotal = () =>
    items.reduce((total, item) => total + item.quantity * item.unitPrice, 0);
  
  const handleSave = () => {
    const budget = {
      os:OS.OS,
      itens: JSON.stringify(items.filter(item => item.name.trim() !== '').map((item)=>({nome: item.name, qtde: item.quantity}))),
    };
    onSave(budget);
    handleClose();
  };
  
  const handleClose = () => {
    setDescription('');
    setValidUntil('');
    setLigacao('3 Cabos');
    setItems([
      {
        id: '1',
        name: '',
        description: '',
        quantity: 1,
        unitPrice: 0,
        query: '',
        sugestoes: [],
      },
    ]);
    onClose();
  };
  //Chamando UseEffect
 
  useEffect (()=>{
    if(almx && Array.isArray(almx)){
      setOpcoes(almx)
    }
  }, [almx])

  //Condicionais  
  if (!isOpen) return null;
  
  const seisCabos = ligacao === '6 Cabos';
  const dozeCabos = ligacao === '12 Cabos';
  
  return (
    <div className={styles.overlay}>
      <div className={styles.backdrop} onClick={handleClose} />
      <div className={styles.modal}>
        {/* Cabeçalho */}
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <div className={styles.headerLeft}>
              <div className={styles.iconContainer}>
                <FileText className={styles.headerIcon} />
              </div>
              <div className={styles.titleContainer}>
                <h2 className={styles.title}>Orçamento da OS N°: {OS.OS.toString().padStart(4, '0')}</h2>
                <p className={styles.subtitle}>Cliente: {OS.cliente}</p>
              </div>
            </div>
            <button onClick={handleClose} className={styles.closeButton}>
              <X className={styles.closeIcon} />
            </button>
          </div>
        </div>

        {/* Corpo */}
        <div className={styles.content}>
          <div className={styles.form}>
            {/* Megômetro */}
            <p>Megômetro</p>
            <div className={styles.gridTwo}>
              <div className={styles.grupo}>
                {['30s', '1min', '10min'].map((label) => (
                  <div className={styles.field} key={label}>
                    <label className={styles.label}><Clock4 className={styles.labelIcon} /> {label}</label>
                    <input
                      type="text"
                      value={megometro[label]}
                      onChange={(e) => setMegometro({ ...megometro, [label]: e.target.value })}
                      className={styles.input}
                      />
                  </div>
                ))}
              </div>
              <div className={styles.grupo}>
                {['IP', 'IA'].map((label) => (
                  <div className={styles.field} key={label}>
                    <label className={styles.label}><FileText className={styles.labelIcon} /> {label}</label>
                    <input
                      type="text"
                      value={megometro[label]}
                      onChange={(e) => setMegometro({ ...megometro, [label]: e.target.value })}
                      className={styles.input}
                      />
                  </div>
                ))}
              </div>
            </div>

            {/* Miliôhmimetro */}
            <p>Miliôhmimetro</p>
            <select
              className={styles.select}
              value={ligacao}
              onChange={(e) => setLigacao(e.target.value)}
            >
              <option>3 Cabos</option>
              <option>6 Cabos</option>
              <option>12 Cabos</option>
            </select>
            <div className={styles.grupo}>
              {[1, 2, 3].map((i) => (
                <div className={styles.field} key={i}>
                  <label className={styles.label}>
                    <Omega className={styles.labelIcon} />
                    {seisCabos || dozeCabos ? `${i}-${i + 3}` : `${i}-${(i % 3) + 1}`}
                  </label>
                  <input
                    type="text"
                    value={miliohmimetro[i] || ''}
                    onChange={(e) => setMiliohmimetro({ ...miliohmimetro, [i]: e.target.value })}
                    className={styles.input}
                    />
                </div>
              ))}
            </div>
            <div className={styles.grupo}>
              {dozeCabos && [7, 8, 9].map((i) => (
                <div className={styles.field} key={i}>
                  <label className={styles.label}>
                    <Omega className={styles.labelIcon} />
                    {i}-{i + 3}
                  </label>
                  <input
                    type="text"
                    value={miliohmimetro[i] || ''}
                    onChange={(e) => setMiliohmimetro({ ...miliohmimetro, [i]: e.target.value })}
                    className={styles.input}
                    />
                </div>
              ))}
            </div>
            {/* Dados Gerais */}
            <p>Registro:</p>
            <div className={styles.gridTwo}>
              <div className={styles.field}>
                <label className={styles.label}><User className={styles.labelIcon} /> Executante</label>
                <select className={styles.input}>
                  <option>Bruno</option>
                  <option>Jair</option>
                  <option>Andson</option>
                  <option>Oslo</option>
                  <option>Soloncy</option>
                </select>
              </div>
              <div className={styles.field}>
                <label className={styles.label}><Calendar className={styles.labelIcon} /> Data dos Testes</label>
                <input
                  type="date"
                  value={validUntil}
                  onChange={(e) => setValidUntil(e.target.value)}
                  className={styles.input}
                />
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Descrição Técnica do Reparo</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className={styles.textarea}
              />
            </div>

            {/* Lista de Itens */}
            <div className={styles.itemsSection}>
              <div className={styles.itemsHeader}>
                <h3 className={styles.itemsTitle}>Orçamento</h3>
                <button onClick={addItem} className={styles.addButton}>
                  <Plus className={styles.addIcon} /> Adicionar Item
                </button>
              </div>

              <div className={styles.itemsList}>
                {items.map((item, index) => (
                  <div key={item.id} className={styles.itemCard}>
                    <div className={styles.itemHeader}>
                      <span className={styles.itemNumber}>Item #{index + 1}</span>
                      {items.length > 1 && (
                        <button onClick={() => removeItem(item.id)} className={styles.removeButton}>
                          <Trash2 className={styles.removeIcon} />
                        </button>
                      )}
                    </div>

                    <div className={styles.itemFields}>
                      <div className={styles.itemFieldsRow}>
                        <div className={`${styles.itemField} ${styles.autocompleteWrapper}`}>
                          <label className={styles.itemLabel}>Nome</label>
                          <input
                            type="text"
                            value={item.query}
                            onChange={(e) => handleQueryChange(item.id, e.target.value)}
                            className={styles.itemInput}
                            placeholder="Digite o nome do item..."
                          />
                          {item.sugestoes.length > 0 && (
                            <ul className={styles.selectField}>
                              {item.sugestoes.slice(0, 3).map((sugestao, idx) => (
                                <li key={idx} onClick={() => handleSelect(item.id, sugestao)}>
                                  {sugestao}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>

                        <div className={styles.itemFieldSmall}>
                          <label className={styles.itemLabel}>Qtde</label>
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) =>
                              updateItem(item.id, 'quantity', parseInt(e.target.value) || 1)
                            }
                            className={styles.itemInput}
                          />
                        </div>

                        <div className={styles.itemFieldSmall}>
                          <label className={styles.itemLabel}>Tipo</label>
                          <select className={styles.input}>
                            <option>Componente</option>
                            <option>Serviço</option>
                            <option>Terceirizado</option>
                          </select>
                        </div>

                        <div className={styles.itemFieldSmall}>
                          <label className={styles.itemLabel}>Valor</label>
                          <div className={styles.itemTotal}>
                            R$ {(item.quantity * item.unitPrice).toFixed(2)}
                          </div>
                        </div>
                      </div>

                      <div className={styles.itemField}>
                        <label className={styles.itemLabel}>Descrição</label>
                        <input
                          type="text"
                          value={item.description}
                          onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                          className={styles.itemInput}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Rodapé */}
        <div className={styles.footer}>
          <button onClick={handleClose} className={styles.cancelButton}>Cancelar</button>
          <button
            onClick={handleSave}
            disabled={items[0].name.trim() === ''}
            className={styles.saveButton}
          >
            Salvar Orçamento
          </button>
        </div>
      </div>
    </div>
  );
};

export default Orcameto;
