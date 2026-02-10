const BASE = "https://codeforces.com/api";

export async function fetchProblems() {
  const res = await fetch(`${BASE}/problemset.problems`);
  const json = await res.json();
  return json.result;
}

export async function fetchSolvedSet(handle: string) {
  const res = await fetch(
    `${BASE}/user.status?handle=${handle}&from=1&count=100000`
  );
  const json = await res.json();

  const set = new Set<string>();
  json.result.forEach((s: any) => {
    if (s.verdict === "OK" && s.problem?.contestId) {
      set.add(`${s.problem.contestId}${s.problem.index}`);
    }
  });
  return set;
}
