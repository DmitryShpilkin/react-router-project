import React, { useState, useEffect } from "react";

const Home = () => {
  // Состояние для хранения текущей даты и времени
  const [time, setTime] = useState(new Date());

  // Состояние для хранения координат курсора мыши
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });

  // Состояние для хранения размеров окна браузера (Viewport)
  const [viewportSize, setViewportSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  // Обработчик события движения мыши.
  // Обновляет координаты курсора в состоянии.
  const handleMouseMove = (event) => {
    setCursorPosition({ x: event.clientX, y: event.clientY });
  };

  // Хук useEffect для управления побочными эффектами (подписки, таймеры)
  useEffect(() => {
    // Создаем таймер, который обновляет время каждую секунду (1000 мс)
    const interval = setInterval(() => setTime(new Date()), 1000);

    // Функция для обработки изменения размера окна.
    // Обновляет состояние viewportSize актуальными значениями.
    const handleResize = () => {
      setViewportSize({ width: window.innerWidth, height: window.innerHeight });
    };

    // Оптимизированный обработчик mousemove с использованием requestAnimationFrame.
    // Это предотвращает лишние перерисовки и снижает нагрузку на CPU.
    const throttledMouseMove = (e) => {
      requestAnimationFrame(() => handleMouseMove(e));
    };

    // Подписываемся на события окна
    window.addEventListener("mousemove", throttledMouseMove);
    window.addEventListener("resize", handleResize);

    // Функция очистки (cleanup), которая выполняется при размонтировании компонента
    // или перед повторным запуском эффекта.
    return () => {
      // Очищаем таймер, чтобы избежать утечек памяти
      clearInterval(interval);
      // Отписываемся от событий, чтобы избежать ошибок и утечек памяти
      window.removeEventListener("mousemove", throttledMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []); // Пустой массив зависимостей означает, что эффект запускается только один раз

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      {/* Заголовок приветствия */}
      <h1>Добро пожаловать!</h1>

      <p>
        {/* Отображение текущей даты */}
        Дата: {time.toLocaleDateString()}
        <br />
        {/* Отображение текущего времени и часового пояса */}
        Время: {time.toLocaleTimeString()} (
        {/* Метод split(' ').pop() извлекает аббревиатуру часового пояса (например, GMT+03:00) */}
        {time.toLocaleTimeString("en-US", { timeZoneName: "short" }).split(" ").pop()}
        )
      </p>

      {/* Отображение UserAgent браузера */}
      <p>UserAgent: {navigator.userAgent}</p>

      <p>
        {/* Отображение размеров окна и плотности пикселей экрана */}
        ViewPort: {viewportSize.width}x{viewportSize.height}, Плотность пикселей:{" "}
        {window.devicePixelRatio}
      </p>

      {/* Отображение текущих координат курсора */}
      <p>Координаты курсора: X: {cursorPosition.x}, Y: {cursorPosition.y}</p>
    </div>
  );
};

export default Home;