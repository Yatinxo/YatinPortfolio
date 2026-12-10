import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import Header, { type PortfolioView } from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import CustomCursor from "./components/ui/CustomCursor";
import LoadingScreen from "./components/ui/LoadingScreen";
import OverviewView from "./components/sections/OverviewView";
import WorksView from "./components/sections/WorksView";
import AboutView from "./components/sections/AboutView";
import ContactView from "./components/sections/ContactView";
import RoseFontView from "./components/sections/RoseFontView";

export function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeView, setActiveView] = useState<PortfolioView>("overview");
  const [showRoseStory, setShowRoseStory] = useState(false);
  const [channel, setChannel] = useState(0);
  const mainRef = useRef<HTMLElement>(null);

  const handleLoadComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleSelectView = useCallback((view: PortfolioView) => {
    setShowRoseStory(false);
    setActiveView(view);
    mainRef.current?.scrollTo({ top: 0 });
  }, []);

  const handleOpenRoseStory = useCallback(() => {
    setShowRoseStory(true);
    mainRef.current?.scrollTo({ top: 0 });
  }, []);

  const handleCloseRoseStory = useCallback(() => {
    setShowRoseStory(false);
    mainRef.current?.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [activeView, showRoseStory]);

  const viewKey = showRoseStory ? "rose-story" : activeView;

  return (
    <div className="h-dvh w-screen overflow-hidden bg-[#FAFAF8] text-[#111111] flex flex-col">
      <CustomCursor />

      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={handleLoadComplete} />}
      </AnimatePresence>

      <Header activeView={activeView} onSelectView={handleSelectView} />

      <main ref={mainRef} className="flex-1 min-h-0 overflow-y-auto lg:overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={viewKey}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="min-h-full lg:h-full w-full"
          >
            {showRoseStory ? (
              <RoseFontView onBack={handleCloseRoseStory} />
            ) : (
              <>
                {activeView === "overview" && (
                  <OverviewView
                    channel={channel}
                    onChannelChange={setChannel}
                    onSelectView={handleSelectView}
                    onOpenRoseStory={handleOpenRoseStory}
                  />
                )}
                {activeView === "works" && <WorksView />}
                {activeView === "about" && <AboutView />}
                {activeView === "contact" && <ContactView />}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onSelectView={handleSelectView} />
    </div>
  );
}

export default App;
