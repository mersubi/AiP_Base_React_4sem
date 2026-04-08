import React, { useState } from 'react';
import { nanoid } from 'nanoid';

function App() {
  // ==========================================
  // --- МОДУЛЬ «ФОРМЫ» ---
  // ==========================================

  // Работа с текстовыми инпутами №1, №2, №3
  const [value1, setValue1] = useState('');
  const [value2, setValue2] = useState('');

  // Работа с textarea №1
  const [text, setText] = useState('');

  // Работа с чекбоксами №1, №2
  const [checked, setChecked] = useState(true);

  // Работа с селектами №1
  const [selected, setSelected] = useState('city2');
  const cities = ['city1', 'city2', 'city3', 'city4'];

  // Работа с радиокнопками №1
  const [radio, setRadio] = useState('1');

  // ==========================================
  // --- МОДУЛЬ «ДАННЫЕ» ---
  // ==========================================

  // Редактирование и удаление в массиве объектов
  const [users, setUsers] = useState([
    { id: nanoid(), name: 'user1', age: 30 },
    { id: nanoid(), name: 'user2', age: 31 },
    { id: nanoid(), name: 'user3', age: 32 },
  ]);

  // Добавление в массив объектов
  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState('');

  const addUser = () => {
    const newUser = { id: nanoid(), name: newName, age: newAge };
    setUsers([...users, newUser]);
    setNewName('');
    setNewAge('');
  };

  const deleteUser = (id) => {
    setUsers(users.filter(user => user.id !== id));
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'sans-serif' }}>
      <h1>МОДУЛЬ «ФОРМЫ»</h1>

      <section>
        <h3>Текстовые инпуты (Складывание чисел)</h3>
        <input value={value1} onChange={e => setValue1(e.target.value)} placeholder="Число 1" />
        <input value={value2} onChange={e => setValue2(e.target.value)} placeholder="Число 2" />
        <p>Результат: {Number(value1) + Number(value2)}</p>
      </section>
      <hr />

      <section>
        <h3>Работа с Textarea</h3>
        <textarea value={text} onChange={e => setText(e.target.value)} />
        <p>Транслит: {text.toUpperCase()}</p>
      </section>
      <hr />

      <section>
        <h3>Работа с Checkbox</h3>
        <input type="checkbox" checked={checked} onChange={() => setChecked(!checked)} />
        <p>Состояние: {checked ? 'отмечен ✅' : 'не отмечен ❌'}</p>
      </section>
      <hr />

      <section>
        <h3>Работа с Select</h3>
        <select value={selected} onChange={e => setSelected(e.target.value)}>
          {cities.map((city, index) => <option key={index}>{city}</option>)}
        </select>
        <p>Выбрано: {selected}</p>
      </section>
      <hr />

      <section>
        <h3>Работа с Radio</h3>
        <input type="radio" name="radio" value="1" checked={radio === '1'} onChange={e => setRadio(e.target.value)} /> 1
        <input type="radio" name="radio" value="2" checked={radio === '2'} onChange={e => setRadio(e.target.value)} /> 2
        <p>Выбран вариант: {radio}</p>
      </section>
      <hr />

      <h1>МОДУЛЬ «ДАННЫЕ»</h1>

      <section>
        <h3>Список пользователей (Удаление и Редактирование)</h3>
        <ul>
          {users.map(user => (
            <li key={user.id}>
              <span>{user.name}, {user.age} лет </span>
              <button onClick={() => deleteUser(user.id)}>Удалить</button>
            </li>
          ))}
        </ul>

        <h4>Добавить нового:</h4>
        <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="Имя" />
        <input value={newAge} onChange={e => setNewAge(e.target.value)} placeholder="Возраст" />
        <button onClick={addUser}>Добавить юзера</button>
      </section>
    </div>
  );
}

export default App;