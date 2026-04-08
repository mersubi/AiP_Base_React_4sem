import React, { useState } from 'react';

function App() {
  // ==========================================
  // --- МОДУЛЬ «СТЕЙТЫ» ---
  // ==========================================

  // Использование стейтов. №1 
  // Создаем стейты для имени, фамилии и возраста с начальными значениями
  const [name, setName] = useState('Иван');
  const [surname, setSurname] = useState('Иванов');
  const [age, setAge] = useState(25);

  // Реактивность стейтов. №1 
  // Стейты для изменения имени и фамилии кнопками
  const [nameReactive, setNameReactive] = useState('Emir');
  const [surnameReactive, setSurnameReactive] = useState('Lastname');

  // Логическое значение в стейте. №1 и №2 
  // Стейт для статуса блокировки пользователя
  const [isBanned, setIsBanned] = useState(false);

  // Счетчик на стейтах. №1 
  // Стейт для числа (возраста), который можно увеличивать и уменьшать
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: '30px', fontFamily: 'sans-serif', lineHeight: '1.6' }}>
      <h1>Модуль «СТЕЙТЫ» </h1>

      {/* Задание: Использование стейтов №1 */}
      <section style={{ marginBottom: '20px', borderBottom: '1px solid #ccc' }}>
        <h3>Использование стейтов (Вывод данных). №1 </h3>
        <p>Имя: <span>{name}</span></p>
        <p>Фамилия: <span>{surname}</span></p>
        <p>Возраст: <span>{age}</span></p>
      </section>

      {/* Задание: Реактивность стейтов №1 */}
      <section style={{ marginBottom: '20px', borderBottom: '1px solid #ccc' }}>
        <h3>Реактивность стейтов (Изменение по кнопке). №1 </h3>
        <p>Текущий юзер: <span>{nameReactive} {surnameReactive}</span></p>
        <button onClick={() => setNameReactive('Александр')}>Изменить имя</button>
        <button onClick={() => setSurnameReactive('Петров')} style={{ marginLeft: '10px' }}>
          Изменить фамилию
        </button>
      </section>

      {/* Задание: Логическое значение №1 и №2 */}
      <section style={{ marginBottom: '20px', borderBottom: '1px solid #ccc' }}>
        <h3>Логическое значение (Бан/Разбан). №1, №2 </h3>
        <p>Статус: <span>{isBanned ? 'Забанен ' : 'Активен '}</span></p>

        {/* Отображаем только нужную кнопку в зависимости от состояния стейта */}
        {isBanned ? (
          <button onClick={() => setIsBanned(false)}>Разбанить пользователя</button>
        ) : (
          <button onClick={() => setIsBanned(true)}>Забанить пользователя</button>
        )}
      </section>

      {/* Задание: Счетчик на стейтах №1 */}
      <section style={{ marginBottom: '20px' }}>
        <h3>Счетчик (Увеличение/Уменьшение возраста). №1 </h3>
        <p>Значение числа: <strong>{count}</strong></p>
        <button onClick={() => setCount(count + 1)}>Увеличить на 1</button>
        <button onClick={() => setCount(count - 1)} style={{ marginLeft: '10px' }}>
          Уменьшить на 1
        </button>
      </section>
    </div>
  );
}

export default App;