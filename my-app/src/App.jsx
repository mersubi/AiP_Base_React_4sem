import React, { useState } from 'react';
import { nanoid } from 'nanoid';
import uuid from 'react-uuid';

function App() {

  // --- МОДУЛЬ «ФОРМИРОВАНИЕ ТЕГОВ» ---

  // Теги в массивах JSX №1
  const arr1 = [<li>1</li>, <li>2</li>, <li>3</li>, <li>4</li>, <li>5</li>];

  // Формирование массива в цикле №1
  const arr2 = [];
  for (let i = 1; i <= 5; i++) {
    arr2.push(<li key={i}>{i}</li>);
  }

  // Из массива данных №1
  const arr3 = ['a', 'b', 'c', 'd', 'e'];
  const res3 = arr3.map((item, index) => <li key={index}>{item}</li>);

  // Вывод массива объектов №1
  const users = [
    { id: 1, name: 'user1', surn: 'surn1', age: 30 },
    { id: 2, name: 'user2', surn: 'surn2', age: 31 },
    { id: 3, name: 'user3', surn: 'surn3', age: 32 },
  ];

  // Таблица пользователей
  const rows = users.map((user) => (
    <tr key={user.id}>
      <td>{user.name}</td>
      <td>{user.surn}</td>
      <td>{user.age}</td>
    </tr>
  ));

  // --- МОДУЛЬ «УНИКАЛЬНЫЕ ID» ---

  // Реализация функций генерации
  const idNanoid = () => nanoid();
  const idUuid = () => uuid();

  // Массив юзеров с генерацией ID №1
  const usersWithIds = [
    { id: idNanoid(), name: 'Emir' },
    { id: idNanoid(), name: 'Ivan' },
    { id: idNanoid(), name: 'Alice' }
  ];

  return (
    <div style={{ padding: '30px', fontFamily: 'sans-serif' }}>
      <h1>Модуль «Формирование тегов»</h1>

      <section>
        <h3>Задание №1 (Массив тегов)</h3>
        <ul>{arr1}</ul>
      </section>
      <hr />

      <section>
        <h3>Задание №1 (Цикл for)</h3>
        <ul>{arr2}</ul>
      </section>
      <hr />

      <section>
        <h3>Задание №1 (Метод map)</h3>
        <ul>{res3}</ul>
      </section>
      <hr />

      <section>
        <h3>Вывод объектов в таблицу</h3>
        <table border="1" cellPadding="5">
          <thead>
            <tr><th>Имя</th><th>Фамилия</th><th>Возраст</th></tr>
          </thead>
          <tbody>{rows}</tbody>
        </table>
      </section>

      <hr />
      <h1>Модуль «Уникальные id»</h1>

      <section>
        <h3>Генерация через nanoid и uuid</h3>
        <p>Пример nanoid: <strong>{idNanoid()}</strong></p>
        <p>Пример uuid: <strong>{idUuid()}</strong></p>
      </section>

      <section>
        <h3>Юзеры с сгенерированными ID</h3>
        <ul>
          {usersWithIds.map(user => (
            <li key={user.id}>ID: {user.id} | Name: {user.name}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default App;