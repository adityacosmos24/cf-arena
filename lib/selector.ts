export function selectProblem({
  problems,
  stats,
  solved1,
  solved2,
  min,
  max
}: any) {
  const statMap = new Map(
    stats.map((s: any) => [`${s.contestId}${s.index}`, s.solvedCount])
  );

  const filtered = problems
    .filter((p: any) => p.rating && p.rating >= min && p.rating <= max)
    .filter((p: any) => {
      const id = `${p.contestId}${p.index}`;
      return !solved1.has(id) && !solved2.has(id);
    })
    .map((p: any) => ({
      ...p,
      solvedCount: statMap.get(`${p.contestId}${p.index}`) || 0
    }))
    .sort((a: any, b: any) => b.solvedCount - a.solvedCount)
    .slice(0, 50);

  return filtered[Math.floor(Math.random() * filtered.length)];
}
