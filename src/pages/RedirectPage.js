import React from "react";
// Импортируем хук useNavigate для управления навигацией без перезагрузки страницы
import { useNavigate } from "react-router-dom";

const RedirectPage = () => {
  // Инициализируем функцию навигации. 
  // В React Router v6 это стандартный способ программной навигации.
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      {/* Заголовок страницы */}
      <h1>Страница Redirect</h1>

      {/* Кнопка, которая вызывает функцию навигации при клике */}
      <button
        onClick={() => {
          // Функция navigate("/") сообщает роутеру, что нужно перейти на путь "/".
          // Это эквивалентно клику по ссылке <a href="/">, но без перезагрузки страницы.
          navigate("/");
        }}
        style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}
      >
        Вернуться на главную
      </button>
    </div>
  );
};

export default RedirectPage;