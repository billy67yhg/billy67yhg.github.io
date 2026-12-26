import { useCallback, useEffect, useRef, useState } from 'react';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectGrid from './components/ProjectGrid';
import CapabilitiesBento from './components/CapabilitiesBento';
import AboutSection from './components/AboutSection';
import ContactFooter from './components/ContactFooter';
import ProjectModal from './components/ProjectModal';
import Toast from './components/Toast';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [toast, setToast] = useState(null);
  const triggerRef = useRef(null);
  const toastTimerRef = useRef(null);
  const toastCounterRef = useRef(0);

  useEffect(() => {
    return () => clearTimeout(toastTimerRef.current);
  }, []);

  const showToast = useCallback((message) => {
    clearTimeout(toastTimerRef.current);
    toastCounterRef.current += 1;
    setToast({ id: toastCounterRef.current, message });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3000);
  }, []);

  const handleSelectProject = useCallback((project, triggerEl) => {
    triggerRef.current = triggerEl || document.activeElement;
    setSelectedProject(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-[#F5F5F5]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#FFFFFF] focus:text-[#0A0A0A] focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <div className="fixed inset-0 bg-arch-grid pointer-events-none" aria-hidden="true" />

      <ScrollProgress />

      <div className="relative z-10">
        <Navbar />

        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          <Hero onShowToast={showToast} />
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <ProjectGrid onSelectProject={handleSelectProject} />
            <CapabilitiesBento />
            <AboutSection />
          </div>
        </main>

        <ContactFooter onShowToast={showToast} />
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={handleCloseModal}
        returnFocusRef={triggerRef}
      />

      <Toast toast={toast} />
    </div>
  );
}
