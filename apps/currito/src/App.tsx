import { useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useParams,
} from 'react-router-dom';
import { Builder } from './components/layout/Builder';
import { AppLayout } from './components/layout/AppLayout';
import { ResumeList } from './components/layout/ResumeList';
import { ensurePresets, useResumeStore } from './store/resumeStore';

/** Ruta del editor: busca el CV por el :resumeId de la URL. Si no existe, a la lista. */
function BuilderRoute() {
  const { resumeId } = useParams();
  const resumes = useResumeStore((s) => s.resumes);
  const setActiveResume = useResumeStore((s) => s.setActiveResume);
  const resume = resumes.find((r) => r.id === resumeId);

  // La URL es la fuente de verdad: sincroniza el CV activo con la ruta.
  useEffect(() => {
    if (resume) setActiveResume(resume.id);
  }, [resume, setActiveResume]);

  if (!resume) return <Navigate to="/" replace />;
  return <Builder key={resume.id} resume={resume} />;
}

export default function App() {
  useEffect(() => {
    // Idempotente: siembra/deduplica/migra presets y respeta borrados posteriores.
    ensurePresets();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<ResumeList />} />
          <Route path="/cv/:resumeId" element={<BuilderRoute />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
