import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost/gestor/backend",
});

const withAuthParams = (user, extraParams = {}) => {
  const params = new URLSearchParams({
    user_id: String(user.id),
    rol: user.rol,
  });

  Object.entries(extraParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.append(key, String(value));
    }
  });

  return params.toString();
};

export const login = (payload) => API.post("/usuarios.php?accion=login", payload);
export const register = (payload) => API.post("/usuarios.php?accion=register", payload);
export const getGeneros = () => API.get("/generos.php");

export const getElementos = (user, filters = {}) => {
  const query = withAuthParams(user, filters);
  return API.get(`/elementos.php?${query}`);
};

export const getElementoById = (user, id) => {
  const query = withAuthParams(user);
  return API.get(`/elementos.php/${id}?${query}`);
};

export const createElemento = (user, payload) => {
  const query = withAuthParams(user);
  return API.post(`/elementos.php?${query}`, payload);
};

export const updateElemento = (user, id, payload) => {
  const query = withAuthParams(user);
  return API.put(`/elementos.php/${id}?${query}`, payload);
};

export const deleteElemento = (user, id) => {
  const query = withAuthParams(user);
  return API.delete(`/elementos.php/${id}?${query}`);
};

export default API;