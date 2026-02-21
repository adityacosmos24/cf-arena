import DuelForm from "../components/DuelForm";
import SolvedChecker from "../components/SolvedChecker";
import CodechefRangePicker from "../components/CodechefRangePicker";

export default function Home() {
  return (
    <div className="space-y-10">
      <DuelForm />
      <SolvedChecker />
      <CodechefRangePicker />
    </div>
  );
}
