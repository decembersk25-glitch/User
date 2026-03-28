const axios = require("axios");

const GITHUB_API = "https://api.github.com";

exports.getWorkflowRuns = async () => {
  const response = await axios.get(
    `${GITHUB_API}/repos/YOUR_USERNAME/YOUR_REPO/actions/runs`,
    {
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      },
    }
  );

  return response.data.workflow_runs;
};