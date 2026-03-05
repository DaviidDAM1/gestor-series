import { Link, useLocation } from "react-router-dom";

export default function Header({ user, onLogout }) {
	const location = useLocation();

	return (
		<header className="app-header">
			<div>
				<h1>Gestor de Series y Películas</h1>
				<p>
					{user.username} · {user.rol}
				</p>
			</div>

			<nav>
				<Link className={location.pathname === "/dashboard" ? "active" : ""} to="/dashboard">
					Mi catálogo
				</Link>
				<Link className={location.pathname === "/progreso" ? "active" : ""} to="/progreso">
					Mi progreso
				</Link>
				{user.rol === "admin" && (
					<Link className={`add-link ${location.pathname === "/elementos/nuevo" ? "active" : ""}`} to="/elementos/nuevo">
						Añadir
					</Link>
				)}
				<button type="button" className="danger" onClick={onLogout}>
					Cerrar sesión
				</button>
			</nav>
		</header>
	);
}
