import React, { useState } from 'react';
import { nanoid } from 'nanoid';

function id() {
  return nanoid();
}

// ============================================================
// МОДУЛЬ «КОМПОНЕНТЫ»
// ============================================================

// 1. Пропсы — компонент Employee
function Employee({ surname, name, patronymic, salary }) {
  return (
    <div style={styles.card}>
      <strong>{surname} {name} {patronymic}</strong> — зарплата: <em>{salary} ₽</em>
    </div>
  );
}

// 2. Дочерний компонент User — бан + редактирование стейта родителя
function User({ id, name, surname, age, isBanned, isEdit, banUser, toggleMode, editUser }) {
  return (
    <tr style={{ background: isBanned ? '#ffe0e0' : 'transparent' }}>
      <td style={styles.td}>
        {isEdit
          ? <input value={name} onChange={e => editUser(id, 'name', e)} style={styles.input} />
          : <span>{name}</span>}
      </td>
      <td style={styles.td}>
        {isEdit
          ? <input value={surname} onChange={e => editUser(id, 'surname', e)} style={styles.input} />
          : <span>{surname}</span>}
      </td>
      <td style={styles.td}>
        {isEdit
          ? <input value={age} onChange={e => editUser(id, 'age', e)} style={styles.input} />
          : <span>{age}</span>}
      </td>
      <td style={styles.td}>
        <span style={{ color: isBanned ? 'red' : 'green' }}>
          {isBanned ? 'Забанен' : 'Активен'}
        </span>
      </td>
      <td style={styles.td}>
        <button onClick={() => banUser(id)} style={styles.btnDanger} disabled={isBanned}>Бан</button>
        {' '}
        <button onClick={() => toggleMode(id)} style={styles.btnEdit}>
          {isEdit ? 'Сохранить' : 'Изменить'}
        </button>
      </td>
    </tr>
  );
}

const initUsers = [
  { id: id(), name: 'Иван', surname: 'Иванов', age: 25, isBanned: false, isEdit: false },
  { id: id(), name: 'Мария', surname: 'Петрова', age: 31, isBanned: false, isEdit: false },
  { id: id(), name: 'Алексей', surname: 'Сидоров', age: 28, isBanned: false, isEdit: false },
];

function Users() {
  const [users, setUsers] = useState(initUsers);

  function banUser(userId) {
    setUsers(users.map(u => u.id === userId ? { ...u, isBanned: true } : u));
  }

  function toggleMode(userId) {
    setUsers(users.map(u => u.id === userId ? { ...u, isEdit: !u.isEdit } : u));
  }

  function editUser(userId, field, event) {
    setUsers(users.map(u => u.id === userId ? { ...u, [field]: event.target.value } : u));
  }

  return (
    <table style={styles.table}>
      <thead>
        <tr style={styles.tableHead}>
          <th>Имя</th><th>Фамилия</th><th>Возраст</th><th>Статус</th><th>Действия</th>
        </tr>
      </thead>
      <tbody>
        {users.map(u => (
          <User key={u.id} {...u} banUser={banUser} toggleMode={toggleMode} editUser={editUser} />
        ))}
      </tbody>
    </table>
  );
}

// 3. Режимы через стейт дочернего компонента
function ProductField({ id, text, type, changeField }) {
  const [isEdit, setIsEdit] = useState(false);
  return (
    <td style={styles.td}>
      {isEdit
        ? <input value={text} onChange={e => changeField(id, type, e)} onBlur={() => setIsEdit(false)} autoFocus style={styles.input} />
        : <span onClick={() => setIsEdit(true)} style={styles.clickable}>{text}</span>}
    </td>
  );
}

function Product({ id, name, cost, catg, changeField }) {
  return (
    <tr>
      <ProductField id={id} text={name} type="name" changeField={changeField} />
      <ProductField id={id} text={cost} type="cost" changeField={changeField} />
      <ProductField id={id} text={catg} type="catg" changeField={changeField} />
    </tr>
  );
}

const initProds = [
  { id: id(), name: 'Ноутбук', cost: '50000', catg: 'Электроника' },
  { id: id(), name: 'Стул', cost: '3000', catg: 'Мебель' },
  { id: id(), name: 'Наушники', cost: '8000', catg: 'Электроника' },
];

function Products() {
  const [prods, setProds] = useState(initProds);

  function changeField(prodId, field, event) {
    setProds(prods.map(p => p.id === prodId ? { ...p, [field]: event.target.value } : p));
  }

  return (
    <table style={styles.table}>
      <thead>
        <tr style={styles.tableHead}>
          <th>Название</th><th>Цена (₽)</th><th>Категория</th>
        </tr>
      </thead>
      <tbody>
        {prods.map(p => <Product key={p.id} {...p} changeField={changeField} />)}
      </tbody>
    </table>
  );
}

// ============================================================
// МОДУЛЬ «КОНЦЕПЦИИ» — Подъём состояния
// ============================================================
function TempInp({ temp, setTemp }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <label style={{ fontWeight: 600, marginRight: 10 }}>Температура (°C):</label>
      <input
        type="number"
        value={temp}
        onChange={e => setTemp(Number(e.target.value))}
        style={{ ...styles.input, width: 100 }}
      />
    </div>
  );
}

function Verdict({ temp }) {
  let state, color;
  if (temp <= 0) { state = '🧊 Лёд (твёрдое)'; color = '#3b82f6'; }
  else if (temp < 100) { state = '💧 Вода (жидкое)'; color = '#10b981'; }
  else { state = '💨 Пар (газообразное)'; color = '#ef4444'; }

  return <p style={{ fontSize: 18, fontWeight: 700, color }}>{temp}°C → {state}</p>;
}

function Calculator() {
  const [temp, setTemp] = useState(20);
  return (
    <div>
      <TempInp temp={temp} setTemp={setTemp} />
      <Verdict temp={temp} />
    </div>
  );
}

// ============================================================
// ГЛАВНЫЙ КОМПОНЕНТ App
// ============================================================
function App() {
  return (
    <div style={{ padding: '30px', fontFamily: 'sans-serif' }}>

      <h1>МОДУЛЬ «КОМПОНЕНТЫ»</h1>

      <section>
        <h3>Пропсы компонентов — компонент Employee</h3>
        <Employee surname="Иванов" name="Иван" patronymic="Иванович" salary={80000} />
        <Employee surname="Петрова" name="Мария" patronymic="Сергеевна" salary={95000} />
        <Employee surname="Сидоров" name="Алексей" patronymic="Петрович" salary={70000} />
      </section>
      <hr />

      <section>
        <h3>Дочерние компоненты, передача стейтов, бан, редактирование — Users → User</h3>
        <Users />
      </section>
      <hr />

      <section>
        <h3>Режимы через стейт дочернего компонента — кликни на ячейку для редактирования</h3>
        <Products />
      </section>
      <hr />

      <h1>МОДУЛЬ «КОНЦЕПЦИИ»</h1>

      <section>
        <h3>Подъём состояния (Lifting State Up) — калькулятор состояния воды</h3>
        <Calculator />
      </section>

    </div>
  );
}

// ============================================================
// СТИЛИ
// ============================================================
const styles = {
  card: {
    background: '#f1f5f9',
    borderRadius: 8,
    padding: '10px 16px',
    marginBottom: 8,
    fontSize: 15,
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: 14,
    marginTop: 8,
  },
  tableHead: {
    background: '#e0e7ff',
    fontWeight: 700,
  },
  td: {
    border: '1px solid #e2e8f0',
    padding: '7px 12px',
    cursor: 'pointer',
  },
  input: {
    border: '1px solid #6366f1',
    borderRadius: 5,
    padding: '3px 8px',
    fontSize: 14,
    outline: 'none',
  },
  btnDanger: {
    background: '#ef4444',
    color: '#fff',
    border: 'none',
    borderRadius: 5,
    padding: '4px 10px',
    cursor: 'pointer',
    fontSize: 13,
  },
  btnEdit: {
    background: '#6366f1',
    color: '#fff',
    border: 'none',
    borderRadius: 5,
    padding: '4px 10px',
    cursor: 'pointer',
    fontSize: 13,
  },
  clickable: {
    cursor: 'pointer',
    display: 'block',
    minWidth: 60,
    minHeight: 20,
  },
};

export default App;