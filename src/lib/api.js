const computedApiBase =
  typeof window !== "undefined" && window.location.hostname === "localhost"
    ? "http://localhost:5000/api"
    : "/api";

const API_BASE = import.meta.env.VITE_API_URL || computedApiBase;
const TOKEN_KEY = "mixmatch_auth_token";

function getToken() {
  return localStorage.getItem(TOKEN_KEY) || "";
}

function getHeaders(extra = {}) {
  const token = getToken();
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  };
}

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: getHeaders(options.headers || {}),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
}

export const api = {
  auth: {
    register: (payload) => request("/auth/register", { method: "POST", body: JSON.stringify(payload) }),
    login: (payload) => request("/auth/login", { method: "POST", body: JSON.stringify(payload) }),
    me: () => request("/auth/me"),
  },
  coupons: {
    validate: (payload) => request("/coupons/validate", { method: "POST", body: JSON.stringify(payload) }),
  },
  orders: {
    list: () => request("/orders"),
    create: (payload) => request("/orders", { method: "POST", body: JSON.stringify(payload) }),
  },
  token: {
    get: getToken,
    set: (token) => localStorage.setItem(TOKEN_KEY, token),
    clear: () => localStorage.removeItem(TOKEN_KEY),
  },
};
