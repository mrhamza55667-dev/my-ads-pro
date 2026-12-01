const { config } = require("../lib/meta");

module.exports = function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  try {
    config();
    return res.status(200).json({ connected: true, accountConfigured: true, message: "Meta API credentials are configured." });
  } catch (error) {
    return res.status(error.statusCode || 500).json({ connected: false, message: error.message });
  }
};