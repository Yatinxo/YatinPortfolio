import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import Header, { type PortfolioView } from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import CustomCursor from "./components/ui/CustomCursor";
import OverviewView from "./components/sections/OverviewView";
import WorksView from "./components/sections/WorksView";
import AboutView from "./components/sections/AboutView";
import ContactView from "./components/sections/ContactView";

export function App() {
  const [activeView, setActiveView] = useState<PortfolioView>("overview");
  const [channel, setChannel] = useState(0);

  return (
    <div className="h-dvh w-screen overflow-hidden bg-[#FAFAF8] text-[#111111] flex flex-col">
      <CustomCursor />
      <Header activeView={activeView} onSelectView={setActiveView} />

      <main className="flex-1 min-h-0 overflow-y-auto lg:overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full"
          >
            {activeView === "overview" && (
              <OverviewView
                channel={channel}
                onChannelChange={setChannel}
                onSelectView={setActiveView}
              />
            )}
            {activeView === "works" && (
              <WorksView channel={channel} onChannelChange={setChannel} />
            )}
            {activeView === "about" && <AboutView />}
            {activeView === "contact" && <ContactView />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onSelectView={setActiveView} />
    </div>
  );
}

export default App;
