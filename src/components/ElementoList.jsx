import { Link } from "react-router-dom";

export default function ElementoList({
	elementos,
	onDelete,
	onToggleFavorite,
	onToggleSeen,
	busyId,
	canDelete,
	canEdit,
}) {
	if (!elementos.length) {
		return <p className="card">No hay elementos que coincidan con los filtros.</p>;
	}

	return (
		<div className="grid-list">
			{elementos.map((elemento) => (
				<article key={elemento.id} className="card item-card">
					<div className="item-card-top">
						<h3>{elemento.titulo}</h3>
						<button
							type="button"
							className={`icon-btn ${Number(elemento.favorito) ? "favorite-active" : ""}`}
							title={elemento.favorito ? "Quitar de favoritos" : "Añadir a favoritos"}
							disabled={busyId === elemento.id}
							onClick={() => onToggleFavorite(elemento)}
						>
							{Number(elemento.favorito) ? "★" : "☆"}
						</button>
					</div>

					<p>
						<strong>Tipo:</strong> {elemento.tipo}
					</p>
					<p>
						<strong>Género:</strong> {elemento.genero}
					</p>
					<p>
						<strong>Estado:</strong> {elemento.estado}
					</p>
					<p>
						<strong>Año:</strong> {elemento.anio || "-"}
					</p>
					<p>
						<strong>Temporada:</strong> {elemento.tipo === "serie" ? elemento.temporada || "-" : "N/A"}
					</p>
					<p>
						<strong>Calificación:</strong> {elemento.calificacion || "-"}
					</p>

					<div className="actions-row">
						<button type="button" className="secondary" disabled={busyId === elemento.id} onClick={() => onToggleSeen(elemento)}>
							{elemento.estado === "vista" ? "Marcar no vista" : "Marcar vista"}
						</button>
						{canEdit && (
							<Link className="warning" to={`/elementos/${elemento.id}/editar`}>
								Editar
							</Link>
						)}
						{canDelete && (
							<button type="button" className="danger" disabled={busyId === elemento.id} onClick={() => onDelete(elemento.id)}>
								Eliminar
							</button>
						)}
					</div>
				</article>
			))}
		</div>
	);
}
