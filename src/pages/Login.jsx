import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login, register } from "../api";

export default function Login({ setUser }) {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!username.trim() || !password.trim()) {
      setError("Debes completar usuario y contraseña");
      return;
    }

    if (isRegister && !correo.trim()) {
      setError("Debes completar el correo");
      return;
    }

    if (isRegister && !/^\S+@\S+\.\S+$/.test(correo.trim())) {
      setError("El correo no es válido");
      return;
    }

    if (isRegister && password !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    setLoading(true);

    try {
      if (isRegister) {
        await register({ username: username.trim(), correo: correo.trim().toLowerCase(), password });
        setSuccess("Usuario registrado correctamente. Ahora inicia sesión.");
        setIsRegister(false);
        setCorreo("");
        setConfirmPassword("");
      } else {
        const res = await login({ username: username.trim(), password });
        setUser(res.data);
        navigate("/dashboard", { replace: true });
      }
    } catch (err) {
      if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else {
        setError("No se pudo conectar con el backend. Verifica Apache y la URL de API.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-layout card">
        <aside className="auth-info">
          <h1>Gestor de Series y Películas</h1>
          <p>Controla tu catálogo, marca favoritos y lleva el estado de visualización de forma sencilla.</p>
        </aside>

        <form className="auth-card" onSubmit={handleSubmit}>
          <h2>{isRegister ? "Crear cuenta" : "Iniciar sesión"}</h2>

          <label htmlFor="username">Usuario</label>
          <input
            id="username"
            type="text"
            placeholder="Ej: user1"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={loading}
          />

          {isRegister && (
            <>
              <label htmlFor="correo">Correo</label>
              <input
                id="correo"
                type="email"
                placeholder="Ej: usuario@correo.com"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                disabled={loading}
              />
            </>
          )}

          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
          />

          {isRegister && (
            <>
              <label htmlFor="confirmPassword">Repetir contraseña</label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={loading}
              />
            </>
          )}

          <button type="submit" className="primary" disabled={loading}>
            {loading ? "Procesando..." : isRegister ? "Registrarme" : "Entrar"}
          </button>

          <button
            type="button"
            className="ghost"
            onClick={() => {
              setIsRegister((prev) => !prev);
              setCorreo("");
              setError("");
              setSuccess("");
            }}
            disabled={loading}
          >
            {isRegister ? "Ya tengo cuenta" : "Crear cuenta"}
          </button>

          {error && <p className="message error">{error}</p>}
          {success && <p className="message success">{success}</p>}
        </form>
      </div>
    </div>
  );
}