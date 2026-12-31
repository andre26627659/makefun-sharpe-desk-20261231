// Final-book execution band: the sleeves above reprice on different clocks (joint every
// two hours, tilt hourly, overlay every six), so the finished book churns in small
// steps that each pay the full venue fee and pool impact. Hold each symbol's weight
// until the finished book wants to move it by at least BAND, then step most of the
// way there. Small layer noise is netted instead of traded; real moves still trade
// within the hour they appear.
import { SYMBOLS } from './universe.js';

const M = SYMBOLS.length;
const GRID = 1000000;
const STEP = 0.9; // share of the gap traded once the band is crossed
const BAND = 0.01; // least move worth paying the round-trip cost for

/** `step` takes the finished book and returns it with the band applied. */
export function createExecutionBand() {
  const held = new Float64Array(M);
  let started = false;
  return {
    step(book) {
      const out = {};
      let gross = 0;
      for (let i = 0; i < M; i++) {
        const want = book[SYMBOLS[i]] || 0;
        if (!started) {
          held[i] = want;
        } else {
          const next = held[i] + STEP * (want - held[i]);
          if (Math.abs(next - held[i]) >= BAND) held[i] = next;
        }
        gross += Math.abs(held[i]);
      }
      started = true;
      const scale = gross > 1 ? 1 / gross : 1;
      for (let i = 0; i < M; i++) {
        const q = Math.trunc(held[i] * scale * GRID);
        if (q !== 0) out[SYMBOLS[i]] = q / GRID;
      }
      return out;
    },
  };
}
