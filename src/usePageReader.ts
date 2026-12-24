import { useEffect, useRef, useState } from 'react';

type ReaderState = 'idle' | 'playing' | 'paused';

function pageText(): string[] {
  const nodes = document.querySelectorAll<HTMLElement>('main h1, main h2, main h3, main p, main li');
  const chunks: string[] = [];
  nodes.forEach(node => {
    if (node.closest('[aria-hidden="true"], [hidden], form, dialog') || !node.getClientRects().length) return;
    const text = node.innerText.replace(/\s+/g, ' ').trim();
    if (!text) return;
    let chunk = '';
    text.split(' ').forEach(word => {
      if (chunk && (chunk + ' ' + word).length > 220) {
        chunks.push(chunk);
        chunk = '';
      }
      chunk += (chunk ? ' ' : '') + word;
    });
    if (chunk) chunks.push(chunk);
  });
  return chunks;
}

export function usePageReader() {
  const [state, setState] = useState<ReaderState>('idle');
  const [error, setError] = useState('');
  const generation = useRef(0);
  const utterance = useRef<SpeechSynthesisUtterance | null>(null);
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

  function stop() {
    generation.current++;
    if (supported) window.speechSynthesis.cancel();
    utterance.current = null;
    setState('idle');
    setError('');
  }

  function start() {
    if (!supported) {
      setError('A leitura em voz alta não está disponível neste navegador.');
      return;
    }
    const chunks = pageText();
    if (!chunks.length) {
      setError('Nenhum texto disponível para leitura nesta página.');
      return;
    }
    const current = ++generation.current;
    window.speechSynthesis.cancel();
    setError('');
    setState('playing');
    const speakNext = (index: number) => {
      if (generation.current !== current) return;
      if (index >= chunks.length) {
        utterance.current = null;
        setState('idle');
        return;
      }
      const part = new SpeechSynthesisUtterance(chunks[index]);
      part.lang = 'pt-BR';
      const voice = window.speechSynthesis.getVoices().find(item => item.lang.replace('_', '-').toLowerCase() === 'pt-br');
      if (voice) part.voice = voice;
      part.onend = () => speakNext(index + 1);
      part.onerror = () => {
        if (generation.current !== current) return;
        utterance.current = null;
        setState('idle');
        setError('Não foi possível reproduzir a leitura. Verifique as vozes do dispositivo.');
      };
      utterance.current = part;
      window.speechSynthesis.speak(part);
    };
    speakNext(0);
  }

  function togglePause() {
    if (!supported) return;
    if (state === 'playing') {
      window.speechSynthesis.pause();
      setState('paused');
    } else if (state === 'paused') {
      window.speechSynthesis.resume();
      setState('playing');
    } else start();
  }

  useEffect(() => () => {
    generation.current++;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }, []);

  return { state, error, supported, start, stop, togglePause };
}
