exports.calculateMetrics = (runs) => {
  const total = runs.length;

  const success = runs.filter(r => r.conclusion === "success").length;
  const failure = runs.filter(r => r.conclusion === "failure").length;

  const avgTime =
    runs.reduce((acc, r) => {
      const start = new Date(r.created_at);
      const end = new Date(r.updated_at);
      return acc + (end - start);
    }, 0) / total;

  return {
    totalRuns: total,
    successRate: (success / total) * 100,
    failureRate: (failure / total) * 100,
    avgBuildTime: avgTime / 1000,
  };
};