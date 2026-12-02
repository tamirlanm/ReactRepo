import { useEffect, useState } from 'react';
import { CALL_TIME, INTERRUPTIONS, START_LOG } from './chaos';
import type { CatLog, RoomId } from './chaos';

const LIFE_STORAGE = 'ccg-office-life';
type Call = { index: number; deadline: number };
type Life = { log: CatLog[]; call: Call | null; cursor: number; focus: number };
const freshLife = (): Life => ({log: START_LOG, call: null, cursor: 0, focus: 0});

function readLife(): Life {
  try {
    const value = JSON.parse(localStorage.getItem(LIFE_STORAGE) || 'null') as Life | null;
    if (!value || !Array.isArray(value.log) || !Number.isInteger(value.cursor) ||
      value.cursor < 0 || !Number.isFinite(value.focus)) return freshLife();
    const call = value.call;
    return {...value, call: call && INTERRUPTIONS[call.index] && Number.isFinite(call.deadline) ? call : null};
  } catch {
    return freshLife();
  }
}

export function useOfficeLife(automatic: boolean) {
  const [life, setLife] = useState(readLife);
  const [now, setNow] = useState(Date.now);
  const [visible, setVisible] = useState(() => !document.hidden);

  useEffect(() => {
    const update = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);

  useEffect(() => {
    try { localStorage.setItem(LIFE_STORAGE, JSON.stringify(life)); } catch {}
  }, [life]);

  useEffect(() => {
    if (!automatic || life.call || !visible) return;
    const timer = window.setTimeout(() => {
      if (!document.hidden) openCall();
    }, life.cursor === 0 ? 20_000 : 37_000);
    return () => window.clearTimeout(timer);
  }, [automatic, visible, life.call, life.cursor]);

  useEffect(() => {
    if (!life.call) return;
    const call = life.call;
    const tick = () => {
      const time = Date.now();
      setNow(time);
      if (time >= call.deadline) {
        const event = INTERRUPTIONS[call.index];
        setLife(current => current.call?.deadline === call.deadline ? {
          ...current, call: null, log: [{
            id: time, room: event.room, title: 'Missed call: ' + event.title,
            detail: event.expired, meme: event.meme,
          }, ...current.log].slice(0, 12),
        } : current);
      }
    };
    tick();
    const timer = window.setInterval(tick, 250);
    return () => window.clearInterval(timer);
  }, [life.call]);

  function openCall(room?: RoomId) {
    const time = Date.now();
    setNow(time);
    setLife(current => {
      if (current.call) return current;
      const index = room ? INTERRUPTIONS.findIndex(event => event.room === room) : current.cursor % INTERRUPTIONS.length;
      return {...current, cursor: current.cursor + 1, call: {index, deadline: time + CALL_TIME}};
    });
  }

  function answerCall(choice: number) {
    if (!life.call || life.call.deadline <= Date.now()) return;
    const event = INTERRUPTIONS[life.call.index];
    const outcome = event.options[choice];
    const entry = {id: Date.now(), room: event.room, title: event.title, detail: outcome.result, meme: outcome.meme??event.meme};
    setLife(current => ({
      ...current, call: null, focus: Math.min(15, current.focus + outcome.focus),
      log: [entry, ...current.log].slice(0, 12),
    }));
    return {outcome, entry};
  }

  return {
    log: life.log,
    focus: life.focus,
    event: life.call ? INTERRUPTIONS[life.call.index] : null,
    deadline: life.call?.deadline ?? null,
    seconds: life.call ? Math.max(0, Math.ceil((life.call.deadline - now) / 1000)) : 0,
    openCall, answerCall,
    clearFocus: () => setLife(current => ({...current, focus: 0})),
    reset: () => setLife(freshLife()),
  };
}
