"use client";

import { useState } from "react";
import { fetchSolvedSet } from "@/lib/cf";

export default function SolvedChecker() {
  const [handle, setHandle] = useState("");
  const [pid, setPid] = useState("");
  const [res, setRes] = useState<string | null>(null);

  async function check() {
    const set = await fetchSolvedSet(handle);
    setRes(set.has(pid) ? "Solved ✅" : "Not Solved ❌");
  }

  return (
    <div className="glass p-6 rounded-2xl mt-8">
      <h3 className="font-semibold mb-3">Solved Checker</h3>
      <input className="input mb-3" placeholder="CF Handle" onChange={e => setHandle(e.target.value)} />
      <input className="input mb-3" placeholder="Problem ID (e.g. 1760E)" onChange={e => setPid(e.target.value)} />
      <button className="button w-full" onClick={check}>Check</button>
      {res && <p className="mt-3">{res}</p>}
    </div>
  );
}
