import { Routes, Route } from "react-router-dom";
import MovieList from "./components/MovieList";

function App() {
  return (
    <div className="app-root">
      <header className="app-header d-flex justify-content-between align-items-center">
        <div>
          <h1 className="app-title">MovieFriend</h1>
          <p className="app-subtitle">Enjoy your free time with us</p>
        </div>
      </header>

      <main className="app-main container-fluid">
        <Routes>
          <Route path="/" element={<MovieList />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
