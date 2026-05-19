const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || "API request failed.");
  }

  return response.json();
}

export function getMenuItems() {
  return request("/menu");
}

export function getCart(sessionId) {
  return request(`/cart/${sessionId}`);
}

export function saveCart(sessionId, items) {
  return request(`/cart/${sessionId}`, {
    method: "PUT",
    body: JSON.stringify({ items }),
  });
}

export function clearRemoteCart(sessionId) {
  return request(`/cart/${sessionId}`, {
    method: "DELETE",
  });
}

export function createOrder(order) {
  return request("/orders", {
    method: "POST",
    body: JSON.stringify(order),
  });
}
