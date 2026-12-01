const { config, metaGet } = require("../lib/meta");

module.exports = async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  try {
    const { accountId } = config();
    const account = await metaGet(accountId, { fields: "id,name,account_status,currency" });
    return res.status(200).json({
      connected: true,
      accountConfigured: true,
      account: { id: account.id, name: account.name, status: account.account_status, currency: account.currency },
      message: "Meta token and ad account access verified."
    });
  } catch (error) {
    const statusCode = Number(error.statusCode) || 500;
    return res.status(statusCode).json({
      connected: false,
      error: statusCode === 503 ? error.message : "Meta could not verify this token or ad account. Check token expiry, ads_read permission, account access, and API version.",
      metaCode: error.metaCode || undefined
    });
  }
};
