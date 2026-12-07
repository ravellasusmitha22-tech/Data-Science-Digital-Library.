import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import { ThemeProvider } from "./theme/ThemeProvider.jsx";
import { LearnerProvider } from "./store/LearnerProvider.jsx";
import Home from "./pages/Home.jsx";
import Subjects from "./pages/Subjects.jsx";
import SubjectDetail from "./pages/SubjectDetail.jsx";
import Modules from "./pages/Modules.jsx";
import ModuleDetail from "./pages/ModuleDetail.jsx";
import Labs from "./pages/Labs.jsx";
import LabDetail from "./pages/LabDetail.jsx";
import Playground from "./pages/Playground.jsx";
import Hackathons from "./pages/Hackathons.jsx";
import SkillLearn from "./pages/SkillLearn.jsx";
import Careers from "./pages/Careers.jsx";
import IdCard from "./pages/IdCard.jsx";
import About from "./pages/About.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <ThemeProvider>
      <LearnerProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/subjects" element={<Subjects />} />
            <Route path="/subjects/:id" element={<SubjectDetail />} />
            <Route path="/modules" element={<Modules />} />
            <Route path="/modules/:id" element={<ModuleDetail />} />
            <Route path="/labs" element={<Labs />} />
            <Route path="/labs/:id" element={<LabDetail />} />
            <Route path="/playground" element={<Playground />} />
            <Route path="/hackathons" element={<Hackathons />} />
            <Route path="/skilllearn" element={<SkillLearn />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/id-card" element={<IdCard />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </LearnerProvider>
    </ThemeProvider>
  );
}
