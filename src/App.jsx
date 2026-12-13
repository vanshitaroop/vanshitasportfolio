import { Routes, Route } from "react-router-dom";
import Portfolio from "./Portfolio";
import AnonymousFeedback from "./pages/AnonymousFeedback";
import Resume from "./pages/Resume";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Portfolio />} />
      <Route path="/feedback" element={<AnonymousFeedback />} />
      <Route path="/resume" element={<Resume />} />
    </Routes>
  );
}
