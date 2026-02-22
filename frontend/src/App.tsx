import { Routes, Route } from "react-router-dom";
import { Landing } from "./pages/Landing";
import { Quiz } from "./pages/Quiz";
import { Generating } from "./pages/Generating";
import { Results } from "./pages/Results";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/quiz" element={<Quiz />} />
      <Route path="/generating" element={<Generating />} />
      <Route path="/results" element={<Results />} />
    </Routes>
  );
}
