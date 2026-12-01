import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CanvaHero, type CategoryFilterKey } from './CanvaHero';
import { RecentResumes } from './RecentResumes';
import { TemplateHub } from './TemplateHub';
import { useResumeStore } from '../../store/resumeStore';
import { importResumeFile } from '../../lib/exportJson';
import { toast } from '../ui/Toast';

export function ResumeList() {
  const navigate = useNavigate();
  const importResume = useResumeStore((s) => s.importResume);
  const setActiveResume = useResumeStore((s) => s.setActiveResume);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilterKey>('all');
  const [activeViewTab, setActiveViewTab] = useState<'all' | 'templates'>('all');

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const imported = await importResumeFile(file);
      importResume(imported);
      setActiveResume(imported.id);
      toast.success(`CV "${imported.documentName}" importado correctamente`);
      navigate(`/cv/${imported.id}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Error al importar el archivo JSON.');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="canva-dashboard-container">
      {/* Input de archivo global para carga rápida desde CanvaHero */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        style={{ display: 'none' }}
        onChange={handleFileChange}
        aria-hidden="true"
      />

      {/* Hero Canva-Style con degradado radiante, buscador y 12 botones circulares */}
      <CanvaHero
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          if (cat !== 'all') {
            const hub = document.getElementById('plantillas');
            if (hub) hub.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        activeViewTab={activeViewTab}
        onSelectViewTab={setActiveViewTab}
        onUploadClick={() => fileInputRef.current?.click()}
      />

      {/* Contenido principal según la pestaña activa */}
      <div className="canva-dashboard-sections">
        {activeViewTab === 'all' && (
          <>
            {/* Sección: Seguir diseñando (Mis CVs) */}
            <RecentResumes
              searchQuery={searchQuery}
              selectedCategory={selectedCategory}
              onClearFilters={handleClearFilters}
              onViewAll={() => setActiveViewTab('templates')}
            />

            {/* Sección: Hub de Diseños (Plantillas recomendadas) */}
            <TemplateHub
              searchQuery={searchQuery}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onViewAll={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
            />
          </>
        )}

        {activeViewTab === 'templates' && (
          <TemplateHub
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onViewAll={() => {
              setSelectedCategory('all');
              setSearchQuery('');
            }}
          />
        )}
      </div>
    </div>
  );
}
