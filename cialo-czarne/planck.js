"use strict";

// h [J·s], c [m/s], kB [J/K]. Wewnętrznie Planck pracuje na długościach w SI.
const H = 6.62607015e-34;
const C = 299792458;
const KB = 1.380649e-23;
const HC_OVER_K = H * C / KB;
const X_CUTOFF = 80;

function spectralDensity(nm, temperature, perWavelength = false) {
  if (nm <= 0) return 0;
  const lambda = nm * 1e-9;
  const x = HC_OVER_K / (lambda * temperature);
  if (x > 700) return 0; // e^x przekracza zakres double, udział jest zaniedbywalny.
  const frequency = C / lambda;
  const perHz = (8 * Math.PI * H / C ** 3) * frequency ** 3 / Math.expm1(x);
  return perWavelength ? perHz * (C / lambda ** 2) * 1e-9 : perHz;
}

function kernel(x) {
  return x === 0 ? 0 : x ** 3 / Math.expm1(x);
}

function integrate(lo, hi) {
  lo = Math.min(lo, X_CUTOFF);
  hi = Math.min(hi, X_CUTOFF);
  if (lo >= hi) return 0;
  const n = Math.max(12, 2 * Math.ceil((hi - lo) / 0.02));
  const step = (hi - lo) / n;
  let sum = kernel(lo) + kernel(hi);
  for (let i = 1; i < n; i++) sum += (i % 2 ? 4 : 2) * kernel(lo + i * step);
  return sum * step / 3;
}

const TOTAL = integrate(0, X_CUTOFF);
function powerFraction(loNm, hiNm, temperature) {
  const scale = 1e9 * HC_OVER_K / temperature;
  return integrate(scale / hiNm, scale / loNm) / TOTAL;
}

function peakWavelength(temperature, perWavelength = false) {
  // Maksima funkcji x³/(e^x−1) i x⁵/(e^x−1) różnią się.
  const peakX = perWavelength ? 4.965114231744276 : 2.821439372122079;
  return 1e9 * HC_OVER_K / (peakX * temperature);
}

if (typeof module !== "undefined") module.exports = { spectralDensity, integrate, powerFraction, peakWavelength, TOTAL };
