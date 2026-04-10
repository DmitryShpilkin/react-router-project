import React, { useState } from "react";

const OpenClosePage = () => {
  // Состояние для хранения URL, введенного пользователем
  const [url, setUrl] = useState("");

  // Обработчик для открытия новой вкладки
  const handleOpenPage = () => {
    // Проверка, что поле не пустое
    if (url.trim()) {
      // window.open(url, "_blank") открывает ссылку в новой вкладке.
      // Браузеры часто блокируют всплывающие окна, если это действие не вызвано напрямую кликом пользователя.
      window.open(url, "_blank");
    } else {
      alert("Введите URL!");
    }
  };

  // Обработчик для закрытия окна
  const handleClosePage = () => {
    // window.close() закрывает текущее окно или вкладку.
    // В современных браузерах этот метод работает только для окон, открытых скриптом через window.open().
    // Если попытаться закрыть вкладку, открытую пользователем вручную, браузер покажет диалоговое окно подтверждения.
    window.close();
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>Открыть/Закрыть страницу</h1>
      
      {/* Поле ввода для URL */}
      <input
        type="text" // Исправлено: отсутствовало type="text"
        placeholder="Введите URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{ marginRight: "10px", padding: "5px" }}
      />
      
      {/* Кнопка открытия страницы */}
      <button onClick={handleOpenPage}>Открыть страницу</button>
      
      <br />
      
      {/* Кнопка закрытия страницы */}
      <button
        onClick={handleClosePage}
        style={{ marginTop: "20px", backgroundColor: "#d32f2f", color: "white" }}
      >
        Закрыть страницу
      </button>
    </div>
  );
};

export default OpenClosePage;