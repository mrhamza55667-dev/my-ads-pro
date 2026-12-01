const { config, metaGet, sendError } = require("../lib/meta");

module.exports = async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  try {
    const { accountId } = config();
    const data = await metaGet(`${accountId}/insights`, {
      date_preset: "last_7d",
      level: "account",
      fields: "account_name,spend,impressions,clicks,ctr,cpc,cpm,reach"
    });
    return res.status(200).json(data);
  } catch (error) {
    return sendError(res, error);
  }
};