import { useMemo, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ElementoForm from "./pages/ElementoForm";
import Progreso from "./pages/Progreso";
import Footer from "./components/Footer";
import "./App.css";

function ProtectedRoute({ user, children }) {
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function AdminRoute({ user, children }) {
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.rol !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("gsp_user");
    return saved ? JSON.parse(saved) : null;
  });

  const authActions = useMemo(
    () => ({
      setAuthUser: (nextUser) => {
        localStorage.setItem("gsp_user", JSON.stringify(nextUser));
        setUser(nextUser);
      },
      logout: () => {
        localStorage.removeItem("gsp_user");
        setUser(null);
      },
    }),
    []
  );

  return (
    <Router>
      <div className="app-shell">
        <main className="app-main">
          <Routes>
            <Route
              path="/login"
              element={user ? <Navigate to="/dashboard" replace /> : <Login setUser={authActions.setAuthUser} />}
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute user={user}>
                  <Dashboard user={user} onLogout={authActions.logout} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/progreso"
              element={
                <ProtectedRoute user={user}>
                  <Progreso user={user} onLogout={authActions.logout} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/elementos/nuevo"
              element={
                <AdminRoute user={user}>
                  <ElementoForm user={user} onLogout={authActions.logout} />
                </AdminRoute>
              }
            />
            <Route
              path="/elementos/:id/editar"
              element={
                <AdminRoute user={user}>
                  <ElementoForm user={user} onLogout={authActions.logout} />
                </AdminRoute>
              }
            />
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;