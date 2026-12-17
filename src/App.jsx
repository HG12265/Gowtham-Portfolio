import { AmbientBackdrop } from './components/layout';
import { DesignSystemPreview } from './sections/DesignSystemPreview';

export function App() {
  return (
    <div className="relative min-h-dvh bg-[var(--color-jet-black)] text-[var(--color-primary-text)]">
      <a href="#main-content" className="cn-skip-link">
        Skip to content
      </a>

      <AmbientBackdrop />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <DesignSystemPreview />
      </main>
    </div>
  );
}

export default App;
