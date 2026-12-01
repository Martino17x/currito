import { useEffect, useRef, useState } from 'react';
import { XIcon } from './icons';

type CloudTab = 'local' | 'gdrive' | 'dropbox' | 'onedrive';

interface DriveFileItem {
  id: string;
  name: string;
  mimeType: string;
  thumbnailLink?: string;
}

const ENV_GOOGLE_CLIENT_ID = ((import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined) ?? '').trim();
const ENV_DROPBOX_APP_KEY = ((import.meta.env.VITE_DROPBOX_APP_KEY as string | undefined) ?? '').trim();
const ENV_ONEDRIVE_CLIENT_ID = ((import.meta.env.VITE_ONEDRIVE_CLIENT_ID as string | undefined) ?? '').trim();

const LS_GOOGLE_CID = 'currito:oauth:google_client_id';
const LS_DROPBOX_KEY = 'currito:oauth:dropbox_app_key';
const LS_ONEDRIVE_CID = 'currito:oauth:onedrive_client_id';

function readFileAsDataUrl(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('No se pudo leer la imagen.'));
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result);
      else reject(new Error('Formato de imagen no compatible.'));
    };
    reader.readAsDataURL(file);
  });
}

function loadScriptOnce(src: string, attrs?: Record<string, string>): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      resolve();
      return;
    }
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) s.setAttribute(k, v);
    }
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`No se pudo cargar ${src}`));
    document.head.appendChild(s);
  });
}

function normalizeShareUrl(rawUrl: string): string {
  const url = rawUrl.trim();
  const driveMatch = /drive\.google\.com\/file\/d\/([^/]+)/i.exec(url);
  if (driveMatch?.[1]) {
    return `https://drive.google.com/uc?export=view&id=${driveMatch[1]}`;
  }
  const driveIdParam = /drive\.google\.com\/open\?id=([^&]+)/i.exec(url);
  if (driveIdParam?.[1]) {
    return `https://drive.google.com/uc?export=view&id=${driveIdParam[1]}`;
  }
  if (/dropbox\.com/i.test(url)) {
    return url.replace(/[?&]dl=0/i, '?raw=1');
  }
  return url;
}

export function CloudMediaModal({
  open,
  title = 'Importar foto o imagen',
  onSelectImage,
  onClose,
}: {
  open: boolean;
  title?: string;
  onSelectImage: (dataUrl: string) => void;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<CloudTab>('local');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [urlInput, setUrlInput] = useState('');

  // Credenciales OAuth opcionales (si no están en .env.local, el usuario puede ingresarlas una vez)
  const [googleClientId, setGoogleClientId] = useState(
    () => ENV_GOOGLE_CLIENT_ID || window.localStorage.getItem(LS_GOOGLE_CID) || '',
  );
  const [dropboxKey, setDropboxKey] = useState(
    () => ENV_DROPBOX_APP_KEY || window.localStorage.getItem(LS_DROPBOX_KEY) || '',
  );
  const [onedriveClientId, setOnedriveClientId] = useState(
    () => ENV_ONEDRIVE_CLIENT_ID || window.localStorage.getItem(LS_ONEDRIVE_CID) || '',
  );

  // Sesión de Google Drive
  const [driveToken, setDriveToken] = useState<string | null>(null);
  const [driveFiles, setDriveFiles] = useState<DriveFileItem[]>([]);
  const [driveQuery, setDriveQuery] = useState('');
  const localInputRef = useRef<HTMLInputElement>(null);

  // Permitir pegar con Ctrl+V cuando el modal está abierto
  useEffect(() => {
    if (!open) return;
    const onPaste = async (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of Array.from(items)) {
        if (item.type.startsWith('image/')) {
          const blob = item.getAsFile();
          if (blob) {
            e.preventDefault();
            try {
              const dataUrl = await readFileAsDataUrl(blob);
              onSelectImage(dataUrl);
              onClose();
            } catch (err) {
              setError(err instanceof Error ? err.message : 'No se pudo pegar la imagen.');
            }
            return;
          }
        }
      }
    };
    window.addEventListener('paste', onPaste);
    return () => window.removeEventListener('paste', onPaste);
  }, [open, onSelectImage, onClose]);

  if (!open) return null;

  const handleLocalFile = async (file: File) => {
    setError(null);
    if (!file.type.startsWith('image/')) {
      setError('Elegí un archivo de imagen (JPG, PNG o WebP).');
      return;
    }
    try {
      setBusy(true);
      const dataUrl = await readFileAsDataUrl(file);
      onSelectImage(dataUrl);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo leer la imagen.');
    } finally {
      setBusy(false);
    }
  };

  // ===== Google Drive OAuth 2.0 (Google Identity Services) =====
  const fetchDriveImages = async (token: string, search = '') => {
    setBusy(true);
    setError(null);
    try {
      const qParts = ["mimeType contains 'image/'", 'trashed = false'];
      if (search.trim()) {
        const safe = search.trim().replace(/'/g, "\\'");
        qParts.push(`name contains '${safe}'`);
      }
      const q = encodeURIComponent(qParts.join(' and '));
      const res = await fetch(
        `https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name,mimeType,thumbnailLink)&orderBy=modifiedTime%20desc&pageSize=24`,
        { headers: { Authorization: `Bearer ${token}` } },
      );
      if (!res.ok) throw new Error('La sesión de Google Drive expiró o no tiene permisos.');
      const json = (await res.json()) as { files?: DriveFileItem[] };
      setDriveFiles(json.files ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudieron listar archivos de Google Drive.');
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    const cid = googleClientId.trim();
    if (!cid) {
      setError(
        'Para iniciar sesión con Google Drive necesitás configurar un Google OAuth Client ID (en .env.local como VITE_GOOGLE_CLIENT_ID o pegándolo acá abajo).',
      );
      return;
    }
    window.localStorage.setItem(LS_GOOGLE_CID, cid);
    try {
      setBusy(true);
      await loadScriptOnce('https://accounts.google.com/gsi/client');
      const g = (window as unknown as {
        google?: {
          accounts?: {
            oauth2?: {
              initTokenClient: (cfg: {
                client_id: string;
                scope: string;
                callback: (resp: { access_token?: string; error?: string }) => void;
              }) => { requestAccessToken: (opts?: { prompt?: string }) => void };
            };
          };
        };
      }).google;
      if (!g?.accounts?.oauth2) {
        throw new Error('Google Identity Services no está disponible.');
      }
      const client = g.accounts.oauth2.initTokenClient({
        client_id: cid,
        scope: 'https://www.googleapis.com/auth/drive.readonly',
        callback: (resp) => {
          if (resp.error || !resp.access_token) {
            setBusy(false);
            setError('No se completó el inicio de sesión con Google.');
            return;
          }
          setDriveToken(resp.access_token);
          void fetchDriveImages(resp.access_token);
        },
      });
      client.requestAccessToken({ prompt: 'consent' });
    } catch (err) {
      setBusy(false);
      setError(err instanceof Error ? err.message : 'Error al iniciar sesión en Google Drive.');
    }
  };

  const handleImportDriveFile = async (file: DriveFileItem) => {
    if (!driveToken) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(
        `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(file.id)}?alt=media`,
        { headers: { Authorization: `Bearer ${driveToken}` } },
      );
      if (!res.ok) throw new Error('No se pudo descargar la foto desde Google Drive.');
      const blob = await res.blob();
      const dataUrl = await readFileAsDataUrl(blob);
      onSelectImage(dataUrl);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al importar desde Google Drive.');
    } finally {
      setBusy(false);
    }
  };

  // ===== Dropbox Chooser (OAuth integrado de Dropbox) =====
  const handleDropboxChoose = async () => {
    setError(null);
    const key = dropboxKey.trim();
    if (!key) {
      setError(
        'Para iniciar sesión con Dropbox necesitás configurar tu Dropbox App Key (VITE_DROPBOX_APP_KEY en .env.local o pegándola acá).',
      );
      return;
    }
    window.localStorage.setItem(LS_DROPBOX_KEY, key);
    try {
      setBusy(true);
      await loadScriptOnce('https://www.dropbox.com/static/api/2/dropins.js', {
        id: 'dropboxjs',
        'data-app-key': key,
      });
      const dbx = (window as unknown as {
        Dropbox?: {
          appKey?: string;
          choose: (opts: {
            linkType: 'direct';
            multiselect: boolean;
            extensions: string[];
            success: (files: Array<{ link: string }>) => void;
            cancel: () => void;
          }) => void;
        };
      }).Dropbox;
      if (!dbx) throw new Error('Dropbox SDK no disponible.');
      dbx.appKey = key;
      dbx.choose({
        linkType: 'direct',
        multiselect: false,
        extensions: ['.png', '.jpg', '.jpeg', '.webp'],
        success: async (files) => {
          const link = files?.[0]?.link;
          if (!link) {
            setBusy(false);
            return;
          }
          try {
            const res = await fetch(link);
            const blob = await res.blob();
            const dataUrl = await readFileAsDataUrl(blob);
            onSelectImage(dataUrl);
            onClose();
          } catch {
            // Fallback directo por URL si CORS restringe el fetch
            onSelectImage(link);
            onClose();
          } finally {
            setBusy(false);
          }
        },
        cancel: () => setBusy(false),
      });
    } catch (err) {
      setBusy(false);
      setError(err instanceof Error ? err.message : 'Error al conectar con Dropbox.');
    }
  };

  // ===== OneDrive Picker (Inicio de sesión Microsoft) =====
  const handleOneDriveOpen = async () => {
    setError(null);
    const cid = onedriveClientId.trim();
    if (!cid) {
      setError(
        'Para iniciar sesión en OneDrive necesitás un Microsoft Azure Client ID (VITE_ONEDRIVE_CLIENT_ID en .env.local o pegándolo acá).',
      );
      return;
    }
    window.localStorage.setItem(LS_ONEDRIVE_CID, cid);
    try {
      setBusy(true);
      await loadScriptOnce('https://js.live.net/v7.2/OneDrive.js');
      const od = (window as unknown as {
        OneDrive?: {
          open: (opts: {
            clientId: string;
            action: 'download';
            multiSelect: boolean;
            advanced?: { filter?: string };
            success: (resp: { value?: Array<{ '@microsoft.graph.downloadUrl'?: string }> }) => void;
            cancel: () => void;
            error: (e: unknown) => void;
          }) => void;
        };
      }).OneDrive;
      if (!od) throw new Error('OneDrive SDK no disponible.');
      od.open({
        clientId: cid,
        action: 'download',
        multiSelect: false,
        advanced: { filter: '.jpg,.jpeg,.png,.webp' },
        success: async (resp) => {
          const dl = resp.value?.[0]?.['@microsoft.graph.downloadUrl'];
          if (!dl) {
            setBusy(false);
            return;
          }
          try {
            const r = await fetch(dl);
            const blob = await r.blob();
            const dataUrl = await readFileAsDataUrl(blob);
            onSelectImage(dataUrl);
            onClose();
          } catch {
            onSelectImage(dl);
            onClose();
          } finally {
            setBusy(false);
          }
        },
        cancel: () => setBusy(false),
        error: () => {
          setBusy(false);
          setError('No se pudo abrir la sesión de OneDrive.');
        },
      });
    } catch (err) {
      setBusy(false);
      setError(err instanceof Error ? err.message : 'Error al conectar con OneDrive.');
    }
  };

  const handleImportUrl = async () => {
    setError(null);
    if (!urlInput.trim()) return;
    const normalized = normalizeShareUrl(urlInput);
    setBusy(true);
    try {
      const res = await fetch(normalized);
      if (res.ok) {
        const blob = await res.blob();
        if (blob.type.startsWith('image/')) {
          const dataUrl = await readFileAsDataUrl(blob);
          onSelectImage(dataUrl);
          onClose();
          return;
        }
      }
      // Si el servidor bloquea CORS, probar carga directa como <img>
      onSelectImage(normalized);
      onClose();
    } catch {
      onSelectImage(normalized);
      onClose();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className="modal cloud-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3>{title}</h3>
          <button type="button" className="btn-icon" onClick={onClose} aria-label="Cerrar">
            <XIcon width={16} height={16} />
          </button>
        </div>

        <div className="cloud-tabs" role="tablist">
          <button
            type="button"
            className={`cloud-tab ${tab === 'local' ? 'cloud-tab--active' : ''}`}
            onClick={() => { setTab('local'); setError(null); }}
          >
            Mi dispositivo
          </button>
          <button
            type="button"
            className={`cloud-tab ${tab === 'gdrive' ? 'cloud-tab--active' : ''}`}
            onClick={() => { setTab('gdrive'); setError(null); }}
          >
            Google Drive
          </button>
          <button
            type="button"
            className={`cloud-tab ${tab === 'dropbox' ? 'cloud-tab--active' : ''}`}
            onClick={() => { setTab('dropbox'); setError(null); }}
          >
            Dropbox
          </button>
          <button
            type="button"
            className={`cloud-tab ${tab === 'onedrive' ? 'cloud-tab--active' : ''}`}
            onClick={() => { setTab('onedrive'); setError(null); }}
          >
            OneDrive / Link
          </button>
        </div>

        <div className="cloud-body">
          {tab === 'local' && (
            <div
              className="cloud-dropzone"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const f = e.dataTransfer.files?.[0];
                if (f) void handleLocalFile(f);
              }}
            >
              <p className="cloud-dropzone__title">Arrastrá tu foto acá o elegila desde tu equipo</p>
              <p className="cloud-dropzone__sub">
                También podés presionar <strong>Ctrl+V</strong> en este momento para pegar una imagen copiada.
              </p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => localInputRef.current?.click()}
                disabled={busy}
              >
                {busy ? 'Cargando…' : 'Elegir archivo local'}
              </button>
              <input
                ref={localInputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void handleLocalFile(f);
                  e.target.value = '';
                }}
              />
            </div>
          )}

          {tab === 'gdrive' && (
            <div className="cloud-provider">
              {!driveToken ? (
                <>
                  <p className="cloud-provider__desc">
                    Iniciá sesión con tu cuenta de Google para explorar y elegir fotos directamente desde tu Google Drive.
                  </p>
                  {!ENV_GOOGLE_CLIENT_ID && (
                    <label className="field">
                      <span className="field-label">Google OAuth Client ID</span>
                      <input
                        type="text"
                        placeholder="xxxx.apps.googleusercontent.com"
                        value={googleClientId}
                        onChange={(e) => setGoogleClientId(e.target.value)}
                      />
                      <span className="field-help">
                        Crealo en Google Cloud Console (OAuth Web con origen autorizado {window.location.origin}) o guardalo en <code>.env.local</code> como <code>VITE_GOOGLE_CLIENT_ID</code>.
                      </span>
                    </label>
                  )}
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => void handleGoogleSignIn()}
                    disabled={busy}
                  >
                    {busy ? 'Conectando…' : 'Iniciar sesión con Google Drive'}
                  </button>
                </>
              ) : (
                <>
                  <div className="cloud-drive-bar">
                    <input
                      type="text"
                      placeholder="Buscar foto en Google Drive…"
                      value={driveQuery}
                      onChange={(e) => setDriveQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') void fetchDriveImages(driveToken, driveQuery);
                      }}
                    />
                    <button
                      type="button"
                      className="btn-secondary btn-small"
                      onClick={() => void fetchDriveImages(driveToken, driveQuery)}
                    >
                      Buscar
                    </button>
                    <button
                      type="button"
                      className="btn-secondary btn-small"
                      onClick={() => {
                        setDriveToken(null);
                        setDriveFiles([]);
                      }}
                    >
                      Cerrar sesión
                    </button>
                  </div>
                  <div className="cloud-drive-grid">
                    {driveFiles.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        className="cloud-drive-item"
                        onClick={() => void handleImportDriveFile(f)}
                        disabled={busy}
                      >
                        {f.thumbnailLink ? (
                          <img src={f.thumbnailLink} alt={f.name} />
                        ) : (
                          <div className="cloud-drive-placeholder">IMG</div>
                        )}
                        <span>{f.name}</span>
                      </button>
                    ))}
                    {!busy && driveFiles.length === 0 && (
                      <p className="field-help">No se encontraron imágenes en tu Google Drive.</p>
                    )}
                  </div>
                </>
              )}
            </div>
          )}

          {tab === 'dropbox' && (
            <div className="cloud-provider">
              <p className="cloud-provider__desc">
                Iniciá sesión en tu cuenta de Dropbox para importar fotos o imágenes directo a tu CV.
              </p>
              {!ENV_DROPBOX_APP_KEY && (
                <label className="field">
                  <span className="field-label">Dropbox App Key</span>
                  <input
                    type="text"
                    placeholder="Tu App Key de Dropbox Developers"
                    value={dropboxKey}
                    onChange={(e) => setDropboxKey(e.target.value)}
                  />
                  <span className="field-help">
                    También podés definirla en <code>.env.local</code> como <code>VITE_DROPBOX_APP_KEY</code>.
                  </span>
                </label>
              )}
              <button
                type="button"
                className="btn-primary"
                onClick={() => void handleDropboxChoose()}
                disabled={busy}
              >
                {busy ? 'Abriendo Dropbox…' : 'Iniciar sesión en Dropbox'}
              </button>
            </div>
          )}

          {tab === 'onedrive' && (
            <div className="cloud-provider">
              <p className="cloud-provider__desc">
                Conectá tu cuenta de Microsoft OneDrive o pegá un enlace directo/compartido de imagen desde la nube.
              </p>
              {!ENV_ONEDRIVE_CLIENT_ID && (
                <label className="field">
                  <span className="field-label">OneDrive / Microsoft Client ID</span>
                  <input
                    type="text"
                    placeholder="Application (client) ID de Azure"
                    value={onedriveClientId}
                    onChange={(e) => setOnedriveClientId(e.target.value)}
                  />
                </label>
              )}
              <button
                type="button"
                className="btn-primary"
                onClick={() => void handleOneDriveOpen()}
                disabled={busy}
              >
                {busy ? 'Abriendo OneDrive…' : 'Iniciar sesión en OneDrive'}
              </button>

              <div className="cloud-divider">o pegá un enlace de imagen (Drive / Dropbox / web)</div>

              <div className="cloud-url-row">
                <input
                  type="url"
                  placeholder="https://..."
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                />
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => void handleImportUrl()}
                  disabled={busy || !urlInput.trim()}
                >
                  Importar URL
                </button>
              </div>
            </div>
          )}

          {error && <p className="field-error" style={{ marginTop: '0.65rem' }}>{error}</p>}
        </div>
      </div>
    </div>
  );
}
