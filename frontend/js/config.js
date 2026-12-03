// Dirección del backend.
// En Vercel, frontend y API comparten el mismo dominio.
// En desarrollo, el frontend usa el puerto 5500 y la API el puerto 5000.
export const API_URL = window.RESERVAS_API_URL || (
  location.port === "5500"
    ? `${location.protocol === "https:" ? "https:" : "http:"}//${location.hostname}:5000/api`
    : `${location.origin}/api`
);
