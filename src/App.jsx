import { useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import UserContext from "./contexts/UserContext";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  const { user, theme } = useContext(UserContext);

  return (
    <div
      className={`flex flex-col min-h-screen w-full transition-colors duration-300 ${
        theme === "light"
          ? "bg-slate-50 text-slate-900"
          : "bg-slate-900 text-slate-50"
      }`}
    >
      {user && <Header />}

      <div className="grow">
        <Routes>
          <Route
            path="/login"
            element={!user ? <Login /> : <Navigate to="/" />}
          />
          <Route
            path="/"
            element={user ? <Dashboard /> : <Navigate to="/login" />}
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;
