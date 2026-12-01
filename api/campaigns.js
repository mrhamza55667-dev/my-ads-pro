const { config, metaGet, sendError } = require("../lib/meta");

module.exports = async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  try {
    const { accountId } = config();
    const data = await metaGet(`${accountId}/campaigns`, {
      fields: "id,name,status,effective_status,objective,daily_budget,lifetime_budget",
      limit: "50"
    });
    return res.status(200).json(data);
  } catch (error) {
    return sendError(res, error);
  }
};