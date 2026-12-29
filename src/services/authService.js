import api from "./api";

const ACCESS_TOKEN_KEY = "marchel_access_token";

function storeAccessToken(accessToken) {
  if (typeof window === "undefined") return;

  if (typeof accessToken === "string" && accessToken) {
    window.sessionStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  } else {
    window.sessionStorage.removeItem(ACCESS_TOKEN_KEY);
  }
}

export async function registerUser({ name, email, password }) {
  const response = await api.post("/auth/register", {
    name,
    email,
    password,
  });

  storeAccessToken(response.data.data.accessToken);
  return response.data.data.user;
}

export async function loginUser({ email, password }) {
  const response = await api.post("/auth/login", {
    email,
    password,
  });

  storeAccessToken(response.data.data.accessToken);
  return response.data.data.user;
}

export async function getCurrentUser() {
  const response = await api.get("/auth/me");
  return response.data.data.user;
}

export async function logoutUser() {
  try {
    await api.post("/auth/logout");
  } finally {
    storeAccessToken(null);
  }
}
