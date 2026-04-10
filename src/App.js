import React from "react";

// Импортируем необходимые компоненты из библиотеки react-router-dom
// BrowserRouter (оборачивается как Router) обеспечивает работу с историей браузера (URL).
// Routes и Route — новые компоненты для декларативного описания путей в v6.
// Link — компонент для создания навигационных ссылок без перезагрузки страницы.
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Импортируем компоненты страниц, которые будут отображаться на разных маршрутах
import Home from "./pages/Home";
import RedirectPage from "./pages/RedirectPage";
import OpenClosePage from "./pages/OpenClosePage";

const App = () => {
  return (
    // Оборачиваем всё приложение в Router, чтобы дать доступ к контексту навигации
    <Router>
      <div style={{ textAlign: "center", fontFamily: "Arial, sans-serif" }}>
        {/* Навигационная панель */}
        <nav style={{ marginBottom: "20px", borderBottom: "1px solid #ccc", paddingBottom: "10px" }}>
          {/* Компонент Link заменяет стандартный тег <a>.
              При клике он меняет URL и перерисовывает только тот компонент, который указан в <Routes>. */}
          <Link to="/" style={{ margin: "0 15px", textDecoration: "none", color: "#007bff" }}>
            Главная
          </Link>
          <Link to="/redirect" style={{ margin: "0 15px", textDecoration: "none", color: "#007bff" }}>
            Redirect
          </Link>
          <Link to="/open-close" style={{ margin: "0 15px", textDecoration: "none", color: "#007bff" }}>
            Открыть/Закрыть
          </Link>
        </nav>

        {/* Блок, в котором будут отображаться компоненты страниц */}
        <Routes>
          {/* Каждый Route описывает соответствие между URL (path) и компонентом (element) */}
          
          {/* Главная страница. Отображается при переходе на корневой путь "/" */}
          <Route path="/" element={<Home />} />

          {/* Страница редиректа. Отображается при переходе на "/redirect" */}
          <Route path="/redirect" element={<RedirectPage />} />

          {/* Страница открытия/закрытия. Отображается при переходе на "/open-close" */}
          <Route path="/open-close" element={<OpenClosePage />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;