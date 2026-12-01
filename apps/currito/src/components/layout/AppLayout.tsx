import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { NavRail } from './NavRail';
import { ToastContainer } from '../ui/Toast';
import { useUiStore } from '../../store/uiStore';

export function AppLayout() {
  const location = useLocation();
  const isBuilder = location.pathname.startsWith('/cv/');

  // Al cambiar de página, los paneles flotantes se cierran
  useEffect(() => {
    useUiStore.setState({ showThemePanel: false, showAtsPanel: false, showTemplateGallery: false });
  }, [location.pathname]);

  return (
    <div className="canva-app-layout">
      <NavRail />
      <div className="canva-main-viewport">
        {isBuilder && <Header />}
        <main className="canva-content-area">
          <Outlet />
        </main>
      </div>
      <ToastContainer />
    </div>
  );
}
