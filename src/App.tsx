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
import { useStyle } from './hooks/useStyle';
import { useStack } from './hooks/useStack';
import { useActiveSection } from './hooks/useActiveSection';
import type { StageId } from './types/tool';

const SECTION_IDS = ['overview', 'directory', 'builder', 'lab'];

export default function App() {
  const { theme, isDark, toggleTheme } = useTheme();
  const { styleId, selectStyle } = useStyle();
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
        styleId={styleId}
        onSelectStyle={selectStyle}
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
        <Overview
          isDark={isDark}
          styleId={styleId}
          activeStage={stageFilter}
          onPickStage={handlePickStage}
        />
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

      {/* Sonner Toast 直接读取当前风格的 CSS Token（表面 / 油墨 / 描边 / 圆角 / 阴影） */}
      <Toaster
        theme={theme}
        position="bottom-right"
        closeButton
        toastOptions={{
          style: {
            borderRadius: 'var(--radius-card)',
            border: '1px solid rgb(var(--c-line))',
            boxShadow: 'var(--shadow-elev)',
            background: 'rgb(var(--c-surface))',
            color: 'rgb(var(--c-ink))',
            fontSize: '12.5px',
          },
        }}
      />
    </div>
  );
}
