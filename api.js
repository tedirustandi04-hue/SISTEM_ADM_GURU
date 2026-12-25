async function apiRequest(action, payload = {}) {
  if (window.APP_CONFIG.DEMO_MODE) {
    throw new Error("Mode demonstrasi aktif. Konfigurasikan backend dan autentikasi terlebih dahulu.");
  }
  if (!window.APP_CONFIG.API_URL || window.APP_CONFIG.API_URL.startsWith("ISI_")) {
    throw new Error("URL Web App belum dikonfigurasi.");
  }
  const token = sessionStorage.getItem("sis_token") || "";
  const response = await fetch(window.APP_CONFIG.API_URL, {
    method:"POST",
    headers:{"Content-Type":"text/plain;charset=utf-8"},
    body:JSON.stringify({action, payload, token})
  });
  if (!response.ok) throw new Error("Server merespons HTTP " + response.status);
  const result = await response.json();
  if (!result.success) throw new Error(result.message || "Permintaan gagal.");
  return result.data;
}
