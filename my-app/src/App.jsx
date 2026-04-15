import React from 'react';
import styled from 'styled-components';
import './styles.css'; // Для задания №1 (Глобальный CSS)
import appStyles from './App.module.css'; // Для последних заданий (CSS Modules)
import inputsStyles from './Inputs.module.css'; // Для последних заданий (CSS Modules)

// ==========================================
// 1. Использование глобального CSS (стр. 1-2)
// ==========================================
export function Task1GlobalCSS() {
  return (
    <div className="task1-container">
      <button className="task1-btn">Кнопка 1</button>
      <button className="task1-btn">Кнопка 2</button>
    </div>
  );
}

// ==========================================
// 2. Вставка данных в атрибут style из объекта (стр. 3-4)
// ==========================================
export function Task2ObjectStyles() {
  const containerStyle2 = {
    padding: '20px',
    backgroundColor: '#f0f0f0',
    border: '2px solid black'
  };

  const btnStyle2 = {
    color: 'white',
    backgroundColor: 'blue',
    margin: '5px'
  };

  return (
    <div style={containerStyle2}>
      <button style={btnStyle2}>Кнопка 1</button>
      <button style={btnStyle2}>Кнопка 2</button>
    </div>
  );
}

// ==========================================
// 3. Атрибут style из отдельного файла (стр. 5-6)
// (Имитируем импорт из styles.js прямо здесь для единого файла)
// ==========================================
const externalStyles = {
  container3: { padding: '15px', border: '2px dashed red' },
  btn3: { color: 'black', fontWeight: 'bold' }
};

export function Task3ExternalObjectStyles() {
  return (
    <div style={externalStyles.container3}>
      <button style={externalStyles.btn3}>Кнопка 1</button>
      <button style={externalStyles.btn3}>Кнопка 2</button>
    </div>
  );
}

// ==========================================
// 4. Работа с CSS стилями напрямую в атрибуте (стр. 7)
// ==========================================
export function Task4DirectInlineStyles() {
  return (
    <div style={{ border: '3px solid green', padding: '10px' }}>
      <button style={{ backgroundColor: 'orange', padding: '5px 10px' }}>Кнопка 1</button>
      <button style={{ backgroundColor: 'orange', padding: '5px 10px' }}>Кнопка 2</button>
    </div>
  );
}

// ==========================================
// 5. Вставка данных из переменных (стр. 8-9)
// ==========================================
export function Task5VariableStyles() {
  const bdWidth = '4px';
  const bdStyle = 'dotted';
  const bdColor = 'purple';

  const btnBg = 'teal';
  const btnTxt = 'white';

  return (
    <div style={{ border: `${bdWidth} ${bdStyle} ${bdColor}`, padding: '20px' }}>
      <button style={{ backgroundColor: btnBg, color: btnTxt }}>Кнопка 1</button>
      <button style={{ backgroundColor: btnBg, color: btnTxt }}>Кнопка 2</button>
    </div>
  );
}

// ==========================================
// 6. Styled Components: Базовая стилизация (стр. 10-11)
// ==========================================
const StyledWrapper6 = styled.div`
  border: 2px solid brown;
  padding: 15px;
  background-color: #fafafa;
`;

const StyledButton6 = styled.button`
  background-color: orangered;
  color: white;
  margin-right: 10px;
`;

export function Task6StyledComponents() {
  return (
    <StyledWrapper6>
      <StyledButton6>Кнопка 1</StyledButton6>
      <StyledButton6>Кнопка 2</StyledButton6>
    </StyledWrapper6>
  );
}

// ==========================================
// 7. Styled Components: Использование пропсов (стр. 12)
// ==========================================
const BlockContainer7 = styled.div`
  display: flex;
  flex-direction: column;
  width: 200px;
  gap: 10px;
  padding: 10px;
  border: 1px solid gray;
`;

const BlockButton7 = styled.button`
  padding: 10px;
  font-size: 16px;
`;

export function BlockTask7() {
  return (
    <BlockContainer7>
      <BlockButton7 disabled>Кнопка 1 (Disabled)</BlockButton7>
      <BlockButton7>Кнопка 2</BlockButton7>
      <BlockButton7 type="reset">Кнопка 3 (Reset)</BlockButton7>
    </BlockContainer7>
  );
}

// ==========================================
// 8. Styled Components: Условный рендеринг (стр. 13)
// ==========================================
const BlockContainer8 = styled.div`
  padding: 20px;
  border: 2px solid black;
`;

const WarnButton = styled.button`
  background-color: ${props => (props.warn ? 'yellow' : 'green')};
  color: ${props => (props.warn ? 'red' : 'white')};
  padding: 10px;
  margin: 5px;
  font-weight: bold;
`;

export function BlockTask8() {
  return (
    <BlockContainer8>
      <WarnButton>Обычная кнопка</WarnButton>
      <WarnButton warn>Кнопка с Warn</WarnButton>
    </BlockContainer8>
  );
}

// ==========================================
// 9. Styled Components: Расширенная стилизация (стр. 14)
// ==========================================
const DIVA = styled.div`
  width: 150px;
  height: 150px;
  background-color: yellow;
  border: 2px solid black;
`;

const DIVB = styled(DIVA)`
  background-color: green;
  border-width: 3px;
`;

const Container14 = styled.div`
  display: flex;
  gap: 20px;
  padding: 20px;
  background-color: #eee;
`;

export function Block1Task9() {
  return (
    <Container14>
      <DIVA>DIVA 1</DIVA>
      <DIVB>DIVB</DIVB>
      <DIVA>DIVA 2</DIVA>
    </Container14>
  );
}

// ==========================================
// 10-13. CSS Modules (Всё вместе из последних уроков)
// Сборка приложения Inputs
// ==========================================
export function InputsTask10() {
  return (
    <>
      <input type="text" className={inputsStyles.input1} placeholder="Input 1" />
      <input type="text" className={inputsStyles.input2} placeholder="Input 2" />
      <input type="text" className={inputsStyles.input3} placeholder="Input 3" />
    </>
  );
}

export function AppModulesFinal() {
  return (
    <div className={appStyles.appWrapper}>
      <h2 className={appStyles.appTitle}>Модули CSS - Инпуты</h2>
      <div className={appStyles.inputsContainer}>
        <InputsTask10 />
      </div>
    </div>
  );
}

// Главный компонент, который рендерит все задания на одной странице для проверки
export default function App() {
  return (
    <div style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '40px' }}>
      <section><h3>Задание 1: Глобальный CSS</h3><Task1GlobalCSS /></section>
      <section><h3>Задание 2: Объекты стилей</h3><Task2ObjectStyles /></section>
      <section><h3>Задание 3: Экспорт объектов</h3><Task3ExternalObjectStyles /></section>
      <section><h3>Задание 4: Inline атрибуты</h3><Task4DirectInlineStyles /></section>
      <section><h3>Задание 5: Переменные</h3><Task5VariableStyles /></section>
      <section><h3>Задание 6: Styled Components</h3><Task6StyledComponents /></section>
      <section><h3>Задание 7: Styled Props (Block)</h3><BlockTask7 /></section>
      <section><h3>Задание 8: Условный рендеринг</h3><BlockTask8 /></section>
      <section><h3>Задание 9: Наследование (Block1)</h3><Block1Task9 /></section>
      <section><h3>Задания 10-13: CSS Modules (App)</h3><AppModulesFinal /></section>
    </div>
  );
}