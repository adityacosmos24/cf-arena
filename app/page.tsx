import DuelForm from "../components/DuelForm";
import SolvedChecker from "../components/SolvedChecker";

export default function Home() {
  return (
    <div className="space-y-10">
      <DuelForm />
      <SolvedChecker />
    </div>
  );
}
