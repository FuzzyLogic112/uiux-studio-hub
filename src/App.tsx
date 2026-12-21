import { useCallback, useState } from 'react';
import { Toaster } from 'sonner';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Overview } from './components/Overview';
import { Directory } from './components/Directory';
import { StackBuilder } from './components/StackBuilder';
import { Playground } from './components/Playground';
import { Footer } from './components/Footer';
import { useTheme } from './hooks/useTheme';
import { useStack } from './hooks/useStack';
import { useActiveSection } from './hooks/useActiveSection';
import type { StageId } from './types/tool';

const SECTION_IDS = ['overview', 'directory', 'builder', 'lab'];

export default function App() {
  const { theme, isDark, toggleTheme } = useTheme();
  const stack = useStack();
  const activeSection = useActiveSection(SECTION_IDS);
  const [stageFilter, setStageFilter] = useState<StageId | 'all'>('all');

  const scrollTo = useCallback((id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handlePickStage = useCallback((stage: StageId | 'all') => {
    setStageFilter(stage);
    window.setTimeout(() => {
      document.getElementById('directory')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Header
        isDark={isDark}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
        selectedCount={stack.selected.length}
        onNavigate={scrollTo}
      />

      <main>
        <Hero
          onExplore={() => scrollTo('directory')}
          onBuild={() => scrollTo('builder')}
          onPickStage={handlePickStage}
        />
        <Overview isDark={isDark} activeStage={stageFilter} onPickStage={handlePickStage} />
        <Directory
          stageFilter={stageFilter}
          onStageFilterChange={setStageFilter}
          selected={stack.selected}
          onToggle={stack.toggle}
        />
        <StackBuilder
          selected={stack.selected}
          onToggle={stack.toggle}
          onSelectPreset={stack.selectPreset}
          onClear={stack.clear}
          activePresetId={stack.activePresetId}
        />
        <Playground />
      </main>

      <Footer />

      <Toaster
        theme={theme}
        position="bottom-right"
        closeButton
        toastOptions={{
          style: {
            borderRadius: '4px',
            border: `1px solid ${isDark ? '#332D26' : '#DDD4C4'}`,
            boxShadow: isDark
              ? '0 10px 30px rgba(0,0,0,0.55)'
              : '0 4px 10px rgba(22,20,18,0.06), 0 16px 36px rgba(22,20,18,0.10)',
            background: isDark ? '#1B1815' : '#FFFDF9',
            color: isDark ? '#F2ECE1' : '#161412',
            fontSize: '12.5px',
          },
        }}
      />
    </div>
  );
}
