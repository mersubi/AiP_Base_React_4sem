import React, { useState } from 'react'; // ВАЖНО: эта строка должна быть самой первой

function App() {
  // --- СОСТОЯНИЯ ДЛЯ ИНТЕРАКТИВА ---
  const [isAdult, setIsAdult] = useState(true);
  const [isAdmin, setIsAdmin] = useState(true);
  const [userAge, setUserAge] = useState(20);
  const [isAuth, setIsAuth] = useState(true);
  const [isAuthInv, setIsAuthInv] = useState(false);

  // --- ЛОГИКА ФУНКЦИЙ ---
  const getDigitsSum = (num) => {
    return String(num).split('').reduce((sum, d) => sum + Number(d), 0);
  };

  const handleEvent = (event) => {
    console.log("Объект события:", event);
    console.log("Целевой элемент:", event.target);
  };

  const funcParam = (arg1, event, arg2) => {
    console.log("Аргумент 1:", arg1);
    console.log("Event:", event);
    console.log("Аргумент 2:", arg2);
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'sans-serif', backgroundColor: '#1212d6' }}>
      <h1 style={{ color: '#333' }}>МОДУЛЬ «УСЛОВИЯ»</h1>

      <section style={{ background: '#207bc0', padding: '15px', borderRadius: '8px', marginBottom: '10px', border: '1px solid #ddd' }}>
        <h3>Показ по условию в React. №1</h3>
        {isAdult ? <p>Вам уже есть 18 лет ✅</p> : <p>Вам еще нет 18 лет ❌</p>}
        <button onClick={() => setIsAdult(!isAdult)}>Переключить isAdult</button>
      </section>

      <section style={{ background: '#207bc0', padding: '15px', borderRadius: '8px', marginBottom: '10px', border: '1px solid #ddd' }}>
        <h3>Условия для возврата тега в JSX. №1</h3>
        {isAdmin && (
          <div style={{ color: 'green', fontWeight: 'bold' }}>
            <p>Админ авторизован. Панель управления открыта.</p>
          </div>
        )}
        <button onClick={() => setIsAdmin(!isAdmin)}>
          {isAdmin ? "Выйти" : "Войти как админ"}
        </button>
      </section>

      <section style={{ background: '#207bc0', padding: '15px', borderRadius: '8px', marginBottom: '10px', border: '1px solid #ddd' }}>
        <h3>Тернарный оператор в JSX. №1</h3>
        <p>Текущий возраст: <strong>{userAge}</strong></p>
        {userAge > 18 ? <p>Доступ разрешен</p> : <p>Доступ запрещен!</p>}
        <button onClick={() => setUserAge(12)}>Мне 12 лет</button>
        <button onClick={() => setUserAge(25)} style={{ marginLeft: '10px' }}>Мне 25 лет</button>
      </section>

      <section style={{ background: '#207bc0', padding: '15px', borderRadius: '8px', marginBottom: '10px', border: '1px solid #ddd' }}>
        <h3>Использование оператора && в JSX. №1</h3>
        {isAuth && <p>✅ Вы успешно авторизованы</p>}
        <button onClick={() => setIsAuth(!isAuth)}>Войти / Выйти</button>
      </section>

      <section style={{ background: '#f207bc0ff', padding: '15px', borderRadius: '8px', marginBottom: '10px', border: '1px solid #ddd' }}>
        <h3>Инвертирование условий в JSX. №1</h3>
        {!isAuthInv && <p>⚠️ Пожалуйста, пройдите авторизацию</p>}
        <button onClick={() => setIsAuthInv(!isAuthInv)}>Переключить статус</button>
      </section>

      <br />
      <h1 style={{ color: '#333' }}>МОДУЛЬ «ФУНКЦИИ»</h1>

      <section style={{ background: '#207bc0', padding: '15px', borderRadius: '8px', marginBottom: '10px', border: '1px solid #ddd' }}>
        <h3>Использование функций в React. №1</h3>
        <p>Сумма цифр числа 123: <strong>{getDigitsSum(123)}</strong></p>
      </section>

      <section style={{ background: '#207bc0', padding: '15px', borderRadius: '8px', marginBottom: '10px', border: '1px solid #ddd' }}>
        <h3>Навешивание событий. №1</h3>
        <button onClick={() => alert(1)}>act1</button>
        <button onClick={() => alert(2)} style={{ marginLeft: '10px' }}>act2</button>
      </section>

      <section style={{ background: '#207bc0', padding: '15px', borderRadius: '8px', marginBottom: '10px', border: '1px solid #ddd' }}>
        <h3>Параметры в функции. №1</h3>
        <button onClick={() => alert('Сообщение 1')}>Кнопка 1</button>
        <button onClick={() => alert('Сообщение 2')} style={{ marginLeft: '10px' }}>Кнопка 2</button>
      </section>

      <section style={{ background: '#207bc0', padding: '15px', borderRadius: '8px', marginBottom: '10px', border: '1px solid #ddd' }}>
        <h3>Объект Event (Консоль F12). №1, №2</h3>
        <button onClick={handleEvent}>Нажми и проверь консоль</button>
      </section>

      <section style={{ background: '#207bc0', padding: '15px', borderRadius: '8px', marginBottom: '10px', border: '1px solid #ddd' }}>
        <h3>Event + Параметры. №4</h3>
        <button onClick={(e) => funcParam("Старт", e, "Финиш")}>
          Передать данные и Event
        </button>
      </section>
    </div>
  );
}

export default App;