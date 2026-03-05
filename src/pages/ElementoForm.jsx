import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createElemento, getElementoById, getGeneros, updateElemento } from "../api";
import Header from "../components/Header";

const initialForm = {
	titulo: "",
	tipo: "serie",
	genero_id: "",
	temporada: "",
	anio: "",
	estado: "no vista",
	calificacion: "",
	favorito: false,
};

export default function ElementoForm({ user, onLogout }) {
	const { id } = useParams();
	const navigate = useNavigate();
	const isEditing = useMemo(() => Boolean(id), [id]);

	const [form, setForm] = useState(initialForm);
	const [generos, setGeneros] = useState([]);
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState("");

	useEffect(() => {
		const loadInitialData = async () => {
			setLoading(true);
			setError("");

			try {
				const generosRes = await getGeneros();
				setGeneros(generosRes.data);

				if (isEditing) {
					const elementoRes = await getElementoById(user, id);
					const elemento = elementoRes.data;

					setForm({
						titulo: elemento.titulo || "",
						tipo: elemento.tipo || "serie",
						genero_id: String(elemento.genero_id || ""),
						temporada: elemento.temporada ?? "",
						anio: elemento.anio ?? "",
						estado: elemento.estado || "no vista",
						calificacion: elemento.calificacion ?? "",
						favorito: Boolean(Number(elemento.favorito)),
					});
				}
			} catch (err) {
				setError(err.response?.data?.error || "No se pudieron cargar los datos del formulario");
			} finally {
				setLoading(false);
			}
		};

		loadInitialData();
	}, [id, isEditing, user]);

	const handleChange = (event) => {
		const { name, value, type, checked } = event.target;
		setForm((prev) => ({
			...prev,
			[name]: type === "checkbox" ? checked : value,
		}));
	};

	const handleSubmit = async (event) => {
		event.preventDefault();
		setError("");

		if (!form.titulo.trim() || !form.genero_id) {
			setError("Título y género son obligatorios");
			return;
		}

		setSaving(true);

		try {
			const payload = {
				titulo: form.titulo.trim(),
				tipo: form.tipo,
				genero_id: Number(form.genero_id),
				temporada: form.tipo === "serie" ? form.temporada : null,
				anio: form.anio || null,
				estado: form.estado,
				calificacion: form.calificacion || null,
				favorito: form.favorito,
			};

			if (isEditing) {
				await updateElemento(user, id, payload);
			} else {
				await createElemento(user, payload);
			}

			navigate("/dashboard", { replace: true });
		} catch (err) {
			setError(err.response?.data?.error || "No se pudo guardar el elemento");
		} finally {
			setSaving(false);
		}
	};

	const handleLogout = () => {
		onLogout();
		navigate("/login", { replace: true });
	};

	return (
		<div className="page-wrapper">
			<Header user={user} onLogout={handleLogout} />

			<section className="card">
				<h2>{isEditing ? "Editar elemento" : "Nuevo elemento"}</h2>

				{loading ? (
					<p>Cargando formulario...</p>
				) : (
					<form className="form-grid" onSubmit={handleSubmit}>
						<label htmlFor="titulo">Título</label>
						<input id="titulo" name="titulo" value={form.titulo} onChange={handleChange} disabled={saving} />

						<label htmlFor="tipo">Tipo</label>
						<select id="tipo" name="tipo" value={form.tipo} onChange={handleChange} disabled={saving}>
							<option value="serie">Serie</option>
							<option value="pelicula">Película</option>
						</select>

						<label htmlFor="genero_id">Género</label>
						<select id="genero_id" name="genero_id" value={form.genero_id} onChange={handleChange} disabled={saving}>
							<option value="">Selecciona un género</option>
							{generos.map((genero) => (
								<option key={genero.id} value={genero.id}>
									{genero.nombre}
								</option>
							))}
						</select>

						{form.tipo === "serie" && (
							<>
								<label htmlFor="temporada">Temporada</label>
								<input
									id="temporada"
									name="temporada"
									type="number"
									min="1"
									value={form.temporada}
									onChange={handleChange}
									disabled={saving}
								/>
							</>
						)}

						<label htmlFor="anio">Año</label>
						<input id="anio" name="anio" type="number" min="1900" max="2099" value={form.anio} onChange={handleChange} disabled={saving} />

						<label htmlFor="estado">Estado</label>
						<select id="estado" name="estado" value={form.estado} onChange={handleChange} disabled={saving}>
							<option value="no vista">No vista</option>
							<option value="vista">Vista</option>
						</select>

						<label htmlFor="calificacion">Calificación (1-10)</label>
						<input
							id="calificacion"
							name="calificacion"
							type="text"
							inputMode="decimal"
							placeholder="Ej: 9.1 o 9,1"
							value={form.calificacion}
							onChange={handleChange}
							disabled={saving}
						/>

						<label className="checkbox-row" htmlFor="favorito">
							<input
								id="favorito"
								name="favorito"
								type="checkbox"
								checked={form.favorito}
								onChange={handleChange}
								disabled={saving}
							/>
							Marcar como favorito
						</label>

						<div className="actions-row">
							<button type="submit" className={isEditing ? "warning" : "success"} disabled={saving}>
								{saving ? "Guardando..." : isEditing ? "Guardar cambios" : "Crear elemento"}
							</button>
							<button type="button" className="secondary" disabled={saving} onClick={() => navigate("/dashboard")}>
								Cancelar
							</button>
						</div>
					</form>
				)}

				{error && <p className="message error">{error}</p>}
			</section>
		</div>
	);
}
