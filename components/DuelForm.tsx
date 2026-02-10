"use client";

import { useState } from "react";
import { fetchProblems, fetchSolvedSet } from "@/lib/cf";
import { selectProblem } from "@/lib/selector";
import { sleep } from "@/lib/sleep";
import ProblemCard from "./ProblemCard";
import Loader from "./Loader";

export default function DuelForm() {
  const [u1, setU1] = useState("");
  const [u2, setU2] = useState("");
  const [min, setMin] = useState(800);
  const [max, setMax] = useState(1200);
  const [problem, setProblem] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function handleFind() {
    setLoading(true);
    const data = await fetchProblems();

    const s1 = await fetchSolvedSet(u1);
    await sleep(2000);
    const s2 = await fetchSolvedSet(u2);

    const picked = selectProblem({
      problems: data.problems,
      stats: data.problemStatistics,
      solved1: s1,
      solved2: s2,
      min,
      max
    });

    setProblem(picked);
    setLoading(false);
  }

  return (
    <div className="glass p-6 rounded-2xl space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <input className="input" placeholder="CF Handle 1" onChange={e => setU1(e.target.value)} />
        <input className="input" placeholder="CF Handle 2" onChange={e => setU2(e.target.value)} />
      </div>

      <div className="flex gap-4">
        <input type="number" className="input" value={min} onChange={e => setMin(+e.target.value)} />
        <input type="number" className="input" value={max} onChange={e => setMax(+e.target.value)} />
      </div>

      <button className="button w-full" onClick={handleFind}>
        Find Duel Problem
      </button>

      {loading && <Loader />}
      {problem && <ProblemCard problem={problem} />}
    </div>
  );
}
