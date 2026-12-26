import { useCallback, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { MotionConfig } from "motion/react";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import { ScrollProgressBar } from "./components/ScrollProgressBar";
import { CustomCursor } from "./components/CustomCursor";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { Preloader } from "./components/Preloader";
import { HomePage } from "./pages/HomePage";
import { CollectionsPage } from "./pages/CollectionsPage";
import { CraftsmanshipPage } from "./pages/CraftsmanshipPage";
import { ChitSchemesPage } from "./pages/ChitSchemesPage";
import { VisitPage } from "./pages/VisitPage";

function AppShell() {
  const { pathname } = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  useSmoothScroll(pathname);

  const handleLoadComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <div className="min-h-screen bg-[#180307] text-[#F8F1E4]">
      <Preloader isVisible={isLoading} onComplete={handleLoadComplete} />
      <ScrollProgressBar />
      <CustomCursor />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage ready={!isLoading} />} />
        <Route path="/collections" element={<CollectionsPage />} />
        <Route path="/craftsmanship" element={<CraftsmanshipPage />} />
        <Route path="/chit-schemes" element={<ChitSchemesPage />} />
        <Route path="/visit" element={<VisitPage />} />
        <Route path="*" element={<HomePage ready={!isLoading} />} />
      </Routes>
      <Footer />
      <WhatsAppButton />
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
