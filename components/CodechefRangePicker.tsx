"use client";

import { useState } from "react";
import { codechefData } from "@/lib/questions";

export default function CodechefRangePicker() {
  const [min, setMin] = useState(1000);
  const [max, setMax] = useState(1300);
  const [problem, setProblem] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);

  function handlePick() {
    if (min > max) {
      alert("Min rating cannot be greater than max rating");
      return;
    }

    const ratings = Object.keys(codechefData)
      .map(Number)
      .filter(r => r >= min && r <= max);

    let merged: string[] = [];

    ratings.forEach(r => {
      merged = merged.concat(codechefData[r as keyof typeof codechefData]);
    });

    if (merged.length === 0) {
      alert("No problems found in this range");
      return;
    }

    const randomProblem =
      merged[Math.floor(Math.random() * merged.length)];

    setProblem(randomProblem);
    setShowModal(true);
  }

  return (
    <>
      <div className="glass p-6 rounded-2xl space-y-4">
        <h3 className="font-semibold text-lg">
          CodeChef Random Picker
        </h3>

        <div className="flex gap-4">
          <input
            type="number"
            className="input"
            value={min}
            onChange={e => setMin(+e.target.value)}
          />
          <input
            type="number"
            className="input"
            value={max}
            onChange={e => setMax(+e.target.value)}
          />
        </div>

        <button className="button w-full" onClick={handlePick}>
          Get Random Problem
        </button>
      </div>

      {/* 🔥 MODAL */}
      {showModal && problem && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
          <div className="bg-neutral-900 p-6 rounded-2xl w-[90%] max-w-md space-y-4">
            <h2 className="text-lg font-semibold">
              🎯 Your Random Problem
            </h2>

            <a
              href={problem}
              target="_blank"
              className="text-indigo-400 hover:underline break-all"
            >
              {problem}
            </a>

            <div className="flex justify-end gap-3 pt-4">
              <button
                className="px-4 py-2 bg-neutral-700 rounded-lg"
                onClick={() => setShowModal(false)}
              >
                Close
              </button>

              <a
                href={problem}
                target="_blank"
                className="px-4 py-2 bg-indigo-600 rounded-lg"
              >
                Solve Now
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}