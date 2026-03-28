const express = require("express");
const router = express.Router();

const { getWorkflowRuns } = require("../services/githubService");
const { calculateMetrics } = require("../utils/metrics");

router.get("/metrics", async (req, res) => {
  try {
    const runs = await getWorkflowRuns();
    const metrics = calculateMetrics(runs);
    res.json(metrics);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch data" });
  }
});

module.exports = router;