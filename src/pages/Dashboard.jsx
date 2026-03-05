import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { deleteElemento, getElementos, getGeneros, updateElemento } from "../api";
import ElementoList from "../components/ElementoList";
import Header from "../components/Header";

const defaultFilters = {
  q: "",
  tipo: "",
  estado: "",
  genero_id: "",
  favorito: "",
  order: "",
};

export default function Dashboard({ user, onLogout }) {
  const navigate = useNavigate();
  const [elementos, setElementos] = useState([]);
  const [generos, setGeneros] = useState([]);
  const [filters, setFilters] = useState(defaultFilters);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");

  const loadData = useCallback(async (activeFilters = defaultFilters) => {
    setLoading(true);
    setError("");

    try {
      const [elementosRes, generosRes] = await Promise.all([
        getElementos(user, activeFilters),
        getGeneros(),
      ]);

      setElementos(elementosRes.data);
      setGeneros(generosRes.data);
    } catch (err) {
      setError(err.response?.data?.error || "No se pudieron cargar los datos");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadData(defaultFilters);
  }, [loadData]);

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleApplyFilters = async (event) => {
    event.preventDefault();
    await loadData(filters);
  };

  const handleClearFilters = async () => {
    setFilters(defaultFilters);
    await loadData(defaultFilters);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Seguro que quieres eliminar este elemento?")) {
      return;
    }

    setBusyId(id);
    setError("");
    try {
      await deleteElemento(user, id);
      setElementos((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.response?.data?.error || "No se pudo eliminar");
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleFavorite = async (elemento) => {
    setBusyId(elemento.id);
    setError("");

    try {
      await updateElemento(user, elemento.id, {
        favorito: !Number(elemento.favorito),
      });

      setElementos((prev) =>
        prev.map((item) =>
          item.id === elemento.id ? { ...item, favorito: Number(!Number(item.favorito)) } : item
        )
      );
    } catch (err) {
      setError(err.response?.data?.error || "No se pudo actualizar favorito");
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleSeen = async (elemento) => {
    setBusyId(elemento.id);
    setError("");

    try {
      await updateElemento(user, elemento.id, {
        estado: elemento.estado === "vista" ? "no vista" : "vista",
      });

      setElementos((prev) =>
        prev.map((item) =>
          item.id === elemento.id
            ? { ...item, estado: item.estado === "vista" ? "no vista" : "vista" }
            : item
        )
      );
    } catch (err) {
      setError(err.response?.data?.error || "No se pudo actualizar estado");
    } finally {
      setBusyId(null);
    }
  };

  const handleLogout = () => {
    onLogout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="page-wrapper">
      <Header user={user} onLogout={handleLogout} />

      <section className="card filters">
        <h2>Filtros</h2>
        <form onSubmit={handleApplyFilters}>
          <input
            name="q"
            placeholder="Buscar por título"
            value={filters.q}
            onChange={handleFilterChange}
          />

          <select name="tipo" value={filters.tipo} onChange={handleFilterChange}>
            <option value="">Todos los tipos</option>
            <option value="serie">Serie</option>
            <option value="pelicula">Película</option>
          </select>

          <select name="estado" value={filters.estado} onChange={handleFilterChange}>
            <option value="">Todos los estados</option>
            <option value="vista">Vista</option>
            <option value="no vista">No vista</option>
          </select>

          <select name="genero_id" value={filters.genero_id} onChange={handleFilterChange}>
            <option value="">Todos los géneros</option>
            {generos.map((genero) => (
              <option key={genero.id} value={genero.id}>
                {genero.nombre}
              </option>
            ))}
          </select>

          <select name="favorito" value={filters.favorito} onChange={handleFilterChange}>
            <option value="">Todos</option>
            <option value="1">Solo favoritos</option>
            <option value="0">No favoritos</option>
          </select>

          <select name="order" value={filters.order} onChange={handleFilterChange}>
            <option value="">Orden por defecto</option>
            <option value="rating_desc">Mayor calificación</option>
            <option value="rating_asc">Menor calificación</option>
          </select>

          <div className="actions-row">
            <button type="submit">Aplicar</button>
            <button type="button" className="secondary" onClick={handleClearFilters}>
              Limpiar
            </button>
          </div>
        </form>
      </section>

      {error && <p className="message error">{error}</p>}
      {loading ? (
        <p className="card">Cargando elementos...</p>
      ) : (
        <ElementoList
          elementos={elementos}
          onDelete={handleDelete}
          onToggleFavorite={handleToggleFavorite}
          onToggleSeen={handleToggleSeen}
          busyId={busyId}
          canDelete={user.rol === "admin"}
          canEdit={user.rol === "admin"}
        />
      )}
    </div>
  );
}