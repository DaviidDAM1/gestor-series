import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getElementos } from "../api";
import Header from "../components/Header";

export default function Progreso({ user, onLogout }) {
  const navigate = useNavigate();
  const [elementos, setElementos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await getElementos(user);
        setElementos(res.data);
      } catch (err) {
        setError(err.response?.data?.error || "No se pudo cargar tu progreso");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [user]);

  const stats = useMemo(() => {
    const total = elementos.length;
    const vistas = elementos.filter((item) => item.estado === "vista").length;
    const favoritas = elementos.filter((item) => Number(item.favorito) === 1).length;
    const noVistas = total - vistas;
    const porcentajeVistas = total > 0 ? Math.round((vistas / total) * 100) : 0;

    return { total, vistas, favoritas, noVistas, porcentajeVistas };
  }, [elementos]);

  const handleLogout = () => {
    onLogout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="page-wrapper">
      <Header user={user} onLogout={handleLogout} />

      <section className="card">
        <h2>Mi progreso</h2>
        <p className="subtitle">Resumen de tu actividad personal en el catálogo.</p>

        {loading ? (
          <p>Cargando progreso...</p>
        ) : (
          <div className="stats-grid">
            <article className="stat-card">
              <h3>Total</h3>
              <p>{stats.total}</p>
            </article>
            <article className="stat-card">
              <h3>Vistas</h3>
              <p>{stats.vistas}</p>
            </article>
            <article className="stat-card">
              <h3>No vistas</h3>
              <p>{stats.noVistas}</p>
            </article>
            <article className="stat-card">
              <h3>Favoritas</h3>
              <p>{stats.favoritas}</p>
            </article>
          </div>
        )}

        {!loading && (
          <div className="progress-wrap">
            <div className="progress-label">
              <span>Progreso de visualización</span>
              <strong>{stats.porcentajeVistas}%</strong>
            </div>
            <div className="progress-bar">
              <div className="progress-value" style={{ width: `${stats.porcentajeVistas}%` }} />
            </div>
          </div>
        )}

        {error && <p className="message error">{error}</p>}
      </section>
    </div>
  );
}
