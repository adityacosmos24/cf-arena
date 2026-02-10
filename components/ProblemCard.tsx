export default function ProblemCard({ problem }: any) {
  const url = `https://codeforces.com/problemset/problem/${problem.contestId}/${problem.index}`;

  return (
    <div className="glass p-6 rounded-2xl">
      <h2 className="text-lg font-semibold">{problem.name}</h2>
      <p className="text-sm text-neutral-400">
        Rating: {problem.rating} · Solved: {problem.solvedCount}
      </p>

      <a
        href={url}
        target="_blank"
        className="inline-block mt-4 text-indigo-400 hover:underline"
      >
        Open on Codeforces →
      </a>
    </div>
  );
}
