import { useEffect, useRef, useState } from 'react';
import { Eye, Hand, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { usePageReader } from './usePageReader';
import './libras.css';

type LibrasWindow = Window & { VLibrasWidget?: { initBtn?: HTMLElement; access?: HTMLElement } };
let widgetPromise: Promise<HTMLElement> | undefined;

function loadInterpreter(): Promise<HTMLElement> {
  if (widgetPromise) return widgetPromise;
  widgetPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://vlibras.gov.br/app/vlibras-plugin.js';
    script.async = true;
    const fail = () => {
      script.remove();
      widgetPromise = undefined;
      reject(new Error('Não foi possível carregar o VLibras.'));
    };
    script.onerror = fail;
    script.onload = () => {
      let attempts = 0;
      const timer = window.setInterval(() => {
        const button = (window as LibrasWindow).VLibrasWidget?.initBtn;
        if (button) {
          window.clearInterval(timer);
          resolve(button);
        } else if (++attempts >= 100) {
          window.clearInterval(timer);
          fail();
        }
      }, 100);
    };
    document.body.appendChild(script);
  });
  return widgetPromise;
}

function GuideCharacter() {
  return (
    <svg className="libras-character" viewBox="0 0 140 140" aria-hidden="true">
      <rect width="140" height="140" rx="30" fill="#dce9ff" />
      <path d="M24 140c2-24 19-38 46-38s44 14 46 38" fill="#2766d1" />
      <path d="M58 93h24v20c-7 8-17 8-24 0z" fill="#b87350" />
      <path d="M40 60c0-25 12-39 31-39 24 0 34 17 32 40l-4 22H43z" fill="#20314d" />
      <ellipse cx="70" cy="66" rx="28" ry="35" fill="#d99469" />
      <path d="M42 57c0-24 13-36 30-36 19 0 31 13 32 33-11-1-20-8-26-18-9 12-21 19-36 21" fill="#20314d" />
      <circle cx="59" cy="65" r="2.8" fill="#263044" />
      <circle cx="81" cy="65" r="2.8" fill="#263044" />
      <path d="M61 81q9 9 18 0" fill="none" stroke="#753f35" strokeWidth="3" strokeLinecap="round" />
      <path d="M51 115l19 15 19-15" fill="none" stroke="#a8ccff" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function LibrasAccess() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [interpreterOpen, setInterpreterOpen] = useState(false);
  const [visualAccess, setVisualAccess] = useState(false);
  const [silentAccess, setSilentAccess] = useState(false);
  const reader = usePageReader();
  useEffect(() => {
    document.documentElement.classList.toggle('visual-access', visualAccess);
    return () => document.documentElement.classList.remove('visual-access');
  }, [visualAccess]);
  useEffect(() => {
    if (!silentAccess) return;
    const previous = new Map<HTMLMediaElement, { muted: boolean; tracks: TextTrackMode[] }>();
    const silence = (media: HTMLMediaElement) => {
      if (!previous.has(media)) previous.set(media, {
        muted: media.muted,
        tracks: Array.from(media.textTracks, track => track.mode)
      });
      media.muted = true;
      Array.from(media.textTracks).forEach(track => {
        if (track.kind === 'captions' || track.kind === 'subtitles') track.mode = 'showing';
      });
    };
    document.querySelectorAll<HTMLMediaElement>('audio, video').forEach(silence);
    const onPlay = (event: Event) => {
      if (event.target instanceof HTMLMediaElement) silence(event.target);
    };
    document.addEventListener('play', onPlay, true);
    const observer = new MutationObserver(() => {
      document.querySelectorAll<HTMLMediaElement>('audio, video').forEach(silence);
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      document.removeEventListener('play', onPlay, true);
      previous.forEach((state, media) => {
        media.muted = state.muted;
        Array.from(media.textTracks).forEach((track, index) => {
          if (state.tracks[index]) track.mode = state.tracks[index];
        });
      });
    };
  }, [silentAccess]);
  function closeInterpreter() {
    const root = document.getElementById('vlibras-app-root');
    if (root) root.style.display = 'none';
    const nativeClose = root?.shadowRoot?.querySelector<HTMLButtonElement>('button[aria-label="Fechar"]');
    if (nativeClose && !nativeClose.closest('[inert]')) nativeClose.click();
    if (root) root.dataset.active = 'false';
    setInterpreterOpen(false);
  }

  useEffect(() => {
    if (!interpreterOpen) return;
    let root: HTMLElement | null = null;
    let observer: MutationObserver | undefined;
    const attach = () => {
      root = document.getElementById('vlibras-app-root');
      if (!root?.shadowRoot) return;
      waiting.disconnect();
      const currentRoot = root;
      const closeImmediately = (event: Event) => {
        const target = event.target;
        if (target instanceof Element && target.closest('button[aria-label="Fechar"]')) {
          currentRoot.style.display = 'none';
          currentRoot.dataset.active = 'false';
          setInterpreterOpen(false);
        }
      };
      root.shadowRoot.addEventListener('click', closeImmediately, true);
      observer = new MutationObserver(() => {
        const app = currentRoot.shadowRoot?.querySelector('#vlibras-app');
        if (app?.hasAttribute('inert') || currentRoot.dataset.active === 'false') {
          currentRoot.style.display = 'none';
          if (currentRoot.dataset.active !== 'false') currentRoot.dataset.active = 'false';
          setInterpreterOpen(false);
        }
      });
      observer.observe(root.shadowRoot, { subtree: true, attributes: true, attributeFilter: ['inert'] });
      observer.observe(root, { attributes: true, attributeFilter: ['data-active'] });
      detach = () => currentRoot.shadowRoot?.removeEventListener('click', closeImmediately, true);
    };
    let detach: (() => void) | undefined;
    const waiting = new MutationObserver(attach);
    waiting.observe(document.body, { childList: true });
    attach();
    return () => { waiting.disconnect(); observer?.disconnect(); detach?.(); };
  }, [interpreterOpen]);

  async function openInterpreter() {
    setLoading(true);
    setError(false);
    try {
      const button = await loadInterpreter();
      if (!dialog.current?.open) return;
      dialog.current?.close();
      const root = document.getElementById('vlibras-app-root');
      if (root) {
        root.style.display = '';
        root.dataset.active = 'true';
      }
      else button.click();
      const access = (window as LibrasWindow).VLibrasWidget?.access;
      if (access) access.style.display = 'none';
      setInterpreterOpen(true);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button className="libras-launch" type="button" onClick={() => dialog.current?.showModal()} aria-haspopup="dialog" aria-label="Acessibilidade" title="Acessibilidade">
        <svg width="26" height="26" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 15a20 20 0 0 1 34 0M4 23a20 20 0 0 0 6 15M38 38a20 20 0 0 0 6-15M17 44a20 20 0 0 0 14 0" />
          <path d="M6 20q18 10 36 0M24 26l-10 14M24 26l10 14" />
          <g fill="currentColor">
            <circle cx="24" cy="13" r="5" />
            <circle cx="5" cy="19" r="2.8" />
            <circle cx="43" cy="19" r="2.8" />
            <circle cx="13" cy="41" r="2.8" />
            <circle cx="35" cy="41" r="2.8" />
          </g>
        </svg>
      </button>
      {(visualAccess || silentAccess || interpreterOpen || reader.enabled || reader.error) && <div className="access-active" aria-label="Recursos ativos">
        {visualAccess && <button type="button" onClick={() => setVisualAccess(false)} aria-label="Fechar modo visual">Visual <X size={17} /></button>}
        {silentAccess && <>
          <a href="#orcamento">Contato por texto</a>
          <button type="button" onClick={() => setSilentAccess(false)} aria-label="Fechar modo silencioso">Silencioso <X size={17} /></button>
        </>}
        {interpreterOpen && <button type="button" onClick={closeInterpreter} aria-label="Fechar Libras">Libras <X size={17} /></button>}
        {reader.enabled && <>
          <button type="button" onClick={reader.togglePause} aria-label={reader.state === 'playing' ? 'Pausar leitura' : 'Iniciar ou continuar leitura'}>
            {reader.state === 'playing' ? <Pause size={17} /> : <Play size={17} />}
            {reader.state === 'playing' ? 'Pausar' : reader.state === 'paused' ? 'Continuar' : 'Ouvir página'}
          </button>
          <span className="reader-hint">Toque em um texto para ouvir</span>
          <button type="button" onClick={reader.stop} aria-label="Fechar leitura">Leitura <X size={17} /></button>
        </>}
        {reader.error && <div className="reader-error" role="alert">{reader.error} <button type="button" onClick={reader.stop} aria-label="Fechar aviso de leitura"><X size={17} /></button></div>}
      </div>}
      <dialog ref={dialog} className="libras-dialog" aria-labelledby="libras-title" onClick={event => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}>
        <div className="libras-content">
          <button className="libras-close" type="button" aria-label="Fechar janela de Libras" onClick={() => dialog.current?.close()}><X size={22} /></button>
          <GuideCharacter />
          <h2 id="libras-title">Acessibilidade</h2>
          <p>Escolha os recursos de acessibilidade do site.</p>
          <div className="access-options">
          <button className="access-icon" type="button" aria-label="Modo visual" title="Modo visual" aria-pressed={visualAccess} onClick={() => { setVisualAccess(!visualAccess); dialog.current?.close(); }}>
            <Eye size={28} aria-hidden="true" />
          </button>
          <button className="access-icon" type="button" aria-label="Modo silencioso" title="Modo silencioso" aria-pressed={silentAccess} onClick={() => { setSilentAccess(!silentAccess); dialog.current?.close(); }}>
            <VolumeX size={28} aria-hidden="true" />
          </button>
          <button className="access-icon" type="button" aria-label="Ouvir página" title="Ouvir página" disabled={!reader.supported} onClick={() => { dialog.current?.close(); reader.start(); }}>
            <Volume2 size={28} aria-hidden="true" />
          </button>
          <button className="access-icon" type="button" aria-label="Libras" title="Libras" aria-pressed={interpreterOpen} disabled={loading} onClick={() => {
            if (interpreterOpen) {
              closeInterpreter();
              dialog.current?.close();
            } else void openInterpreter();
          }}>
            <Hand size={28} aria-hidden="true" />
          </button>
          </div>
          {!reader.supported && <p>Leitura em voz alta indisponível neste navegador.</p>}
          {reader.error && <p role="alert">{reader.error}</p>}
          {error && <p role="alert">Não foi possível carregar o intérprete. Tente novamente ou acesse o <a href="https://www.vlibras.gov.br/" target="_blank" rel="noreferrer">site do VLibras</a>.</p>}
        </div>
      </dialog>
    </>
  );
}
