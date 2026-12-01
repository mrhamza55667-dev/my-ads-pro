const GRAPH_VERSION = process.env.META_API_VERSION || "v27.0";

function config() {
  const token = process.env.META_ACCESS_TOKEN;
  const rawAccount = process.env.META_AD_ACCOUNT_ID;
  if (!token || !rawAccount) {
    const error = new Error("Meta API is not configured. Add META_ACCESS_TOKEN and META_AD_ACCOUNT_ID in Vercel Environment Variables.");
    error.statusCode = 503;
    throw error;
  }
  const accountId = rawAccount.startsWith("act_") ? rawAccount : `act_${rawAccount}`;
  return { token, accountId };
}

async function metaGet(path, params = {}) {
  const { token } = config();
  const url = new URL(`https://graph.facebook.com/${GRAPH_VERSION}/${path.replace(/^\//, "")}`);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, String(value));
  url.searchParams.set("access_token", token);
  const response = await fetch(url, { headers: { Accept: "application/json" } });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok || payload.error) {
    const err = new Error(payload?.error?.message || `Meta API request failed (${response.status})`);
    err.statusCode = response.status || 502;
    err.metaCode = payload?.error?.code;
    err.metaSubcode = payload?.error?.error_subcode;
    throw err;
  }
  return payload;
}

function sendError(res, error) {
  const status = Number(error.statusCode) || 500;
  const authOrPermission = [10, 100, 190, 200].includes(Number(error.metaCode));
  res.status(status).json({
    error: status === 503 ? error.message : authOrPermission
      ? "Meta denied access. Renew the token and confirm ads_read permission and access to the selected ad account."
      : "Meta API request failed. Check the selected ad account, API version, and requested report fields.",
    metaCode: error.metaCode || undefined,
    metaSubcode: error.metaSubcode || undefined
  });
}

module.exports = { config, metaGet, sendError };
