import React from "react";

function App() {
  // --- Введение в язык JSX в React ---
  // №1
  const task1_1 = <div>Новый измененный текст</div>;

  // №2
  const task1_2 = (
    <div>
      <p>Первый абзац текста.</p>
      <p>Второй абзац текста.</p>
    </div>
  );

  // №3
  const task1_3 = (
    <div>
      <p className="first-paragraph">Текст с классом 1.</p>
      <p className="second-paragraph">Текст с классом 2.</p>
    </div>
  );

  // --- Возврат вложенных тегов JSX функциями ---
  // №1
  const task2_1 = (
    <ul>
      <li>Пункт 1</li>
      <li>Пункт 2</li>
      <li>Пункт 3</li>
      <li>Пункт 4</li>
      <li>Пункт 5</li>
      <li>Пункт 6</li>
      <li>Пункт 7</li>
      <li>Пункт 8</li>
      <li>Пункт 9</li>
      <li>Пункт 10</li>
    </ul>
  );

  // --- Особенности возврата нескольких тегов в JSX ---
  // №1
  const task3_1 = (
    <>
      <ul>
        <li>text1</li>
        <li>text2</li>
        <li>text3</li>
      </ul>
      <ul>
        <li>text1</li>
        <li>text2</li>
        <li>text3</li>
      </ul>
    </>
  );

  // --- Правила возврата функцией при сносе тега вниз в JSX ---
  // №1
  const task4_1 = (
    <ul>
      <li>text1</li>
      <li>text2</li>
      <li>text3</li>
    </ul>
  );

  // --- Возврат незакрытого тега JSX ---
  // №1
  const task5_1 = <input />;

  // --- Возврат функцией пустого тега в JSX ---
  // №1
  const task6_1 = (
    <>
      <input />
      <input />
      <input />
    </>
  );

  // --- Вставка значений переменных и констант в JSX ---
  // №1
  const str1 = "text1";
  const str2 = "text2";
  const task7_1 = (
    <div>
      <p>{str1}</p>
      <p>{str2}</p>
    </div>
  );

  // --- Нюансы при вставке значений переменных ---
  // №1
  const name_user = "Emir";
  const age_user = "20";
  const task8_1 = (
    <div>
      name: {name_user}
      <br />
      age: {age_user}
    </div>
  );

  // --- Вставка массивов в JSX ---
  // №1
  const arr = [1, 2, 3, 4, 5];
  const task9_1 = (
    <ul>
      <li>{arr[0]}</li>
      <li>{arr[1]}</li>
      <li>{arr[2]}</li>
      <li>{arr[3]}</li>
      <li>{arr[4]}</li>
    </ul>
  );

  // --- Вставка объектов в JSX ---
  // №1
  const obj = { name: "john", surname: "smit" };
  const task10_1 = (
    <p>
      name: <span>{obj.name}</span>, <br />
      surname: <span>{obj.surname}</span>
    </p>
  );

  // --- Вставка переменных и констант в атрибуты тегов в JSX ---
  // №1
  const attr = "block";
  const task11_1 = <div id={attr}>текст с id="block"</div>;

  // --- Особенности хранения нескольких тегов в константах JSX ---
  // №1
  const li1 = <li>text1</li>;
  const li2 = <li>text2</li>;
  const li3 = <li>text3</li>;
  const task12_1 = (
    <ul>
      {li1}
      {li2}
      {li3}
    </ul>
  );

  // --- Теги на разных строках в JSX ---
  // №1
  const items = (
    <>
      <li>text1</li>
      <li>text2</li>
      <li>text3</li>
    </>
  );

  // --- Закрытость тегов JSX ---
  // №1
  const task15_1 = (
    <div>
      <input />
      <br />
      <input />
      <br />
      <input />
    </div>
  );

  // --- Корректность верстки в React ---
  // №1
  const task16_1 = (
    <table border="1">
      <thead>
        <tr>
          <th>Col 1</th>
          <th>Col 2</th>
          <th>Col 3</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1.1</td>
          <td>1.2</td>
          <td>1.3</td>
        </tr>
        <tr>
          <td>2.1</td>
          <td>2.2</td>
          <td>2.3</td>
        </tr>
        <tr>
          <td>3.1</td>
          <td>3.2</td>
          <td>3.3</td>
        </tr>
      </tbody>
    </table>
  );

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Введение в язык JSX в React</h2>
      <h4>Задание №1</h4>
      {task1_1}
      <h4>Задание №2</h4>
      {task1_2}
      <h4>Задание №3</h4>
      {task1_3}
      <hr />

      <h2>Возврат вложенных тегов JSX функциями</h2>
      <h4>Задание №1</h4>
      {task2_1}
      <hr />

      <h2>Особенности возврата нескольких тегов в JSX</h2>
      <h4>Задание №1</h4>
      {task3_1}
      <hr />

      <h2>Правила возврата функцией при сносе тега вниз в JSX</h2>
      <h4>Задание №1</h4>
      {task4_1}
      <hr />

      <h2>Возврат незакрытого тега JSX</h2>
      <h4>Задание №1</h4>
      {task5_1}
      <hr />

      <h2>Возврат функцией пустого тега в JSX</h2>
      <h4>Задание №1</h4>
      {task6_1}
      <hr />

      <h2>Вставка значений переменных и констант в JSX</h2>
      <h4>Задание №1</h4>
      {task7_1}
      <hr />

      <h2>Нюансы при вставке значений переменных</h2>
      <h4>Задание №1</h4>
      {task8_1}
      <hr />

      <h2>Вставка массивов в JSX</h2>
      <h4>Задание №1</h4>
      {task9_1}
      <hr />

      <h2>Вставка объектов в JSX</h2>
      <h4>Задание №1</h4>
      {task10_1}
      <hr />

      <h2>Вставка переменных и констант в атрибуты тегов в JSX</h2>
      <h4>Задание №1</h4>
      {task11_1}
      <hr />

      <h2>Особенности хранения нескольких тегов в константах JSX</h2>
      <h4>Задание №1</h4>
      {task12_1}
      <hr />

      <h2>Теги на разных строках в JSX</h2>
      <h4>Задание №1</h4>
      <ul>{items}</ul>
      <hr />

      <h2>Закрытость тегов JSX</h2>
      <h4>Задание №1</h4>
      {task15_1}
      <hr />

      <h2>Корректность верстки в React</h2>
      <h4>Задание №1</h4>
      {task16_1}
    </div>
  );
}

export default App;