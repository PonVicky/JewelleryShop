import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { MotionConfig } from "motion/react";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import { ScrollProgressBar } from "./components/ScrollProgressBar";
import { CustomCursor } from "./components/CustomCursor";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { CollectionsPage } from "./pages/CollectionsPage";
import { CraftsmanshipPage } from "./pages/CraftsmanshipPage";
import { ChitSchemesPage } from "./pages/ChitSchemesPage";
import { VisitPage } from "./pages/VisitPage";

function AppShell() {
  const { pathname } = useLocation();
  useSmoothScroll(pathname);

  return (
    <div className="min-h-screen bg-[#180307] text-[#F8F1E4]">
      <ScrollProgressBar />
      <CustomCursor />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/collections" element={<CollectionsPage />} />
        <Route path="/craftsmanship" element={<CraftsmanshipPage />} />
        <Route path="/chit-schemes" element={<ChitSchemesPage />} />
        <Route path="/visit" element={<VisitPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
      <Footer />
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
