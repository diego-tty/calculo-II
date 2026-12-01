export const CURVE_DEFINITIONS = {
  conicalHelix: {
    id: 'conicalHelix',
    name: 'Hélice Cónica Ascendente',
    tMin: 0,
    tMax: 4 * Math.PI,
    domainText: 't ∈ [0, 4π]',
    equationText: 'r(t) = ((1.2 + 0.32t)cos t, 0.55t - 3.4, (1.2 + 0.32t)sen t)',
    evaluatePosition(t, target) {
      const radius = 1.2 + 0.32 * t;
      return target.set(
        radius * Math.cos(t),
        0.55 * t - 3.4,
        radius * Math.sin(t)
      );
    },
    evaluateFirstDerivative(t, target) {
      const radius = 1.2 + 0.32 * t;
      const dr = 0.32;
      const cosT = Math.cos(t);
      const sinT = Math.sin(t);
      return target.set(
        dr * cosT - radius * sinT,
        0.55,
        dr * sinT + radius * cosT
      );
    },
    evaluateSecondDerivative(t, target) {
      const radius = 1.2 + 0.32 * t;
      const dr = 0.32;
      const cosT = Math.cos(t);
      const sinT = Math.sin(t);
      return target.set(
        -2 * dr * sinT - radius * cosT,
        0,
        2 * dr * cosT - radius * sinT
      );
    }
  },

  torusKnot: {
    id: 'torusKnot',
    name: 'Nudo Toroidal (2, 3)',
    tMin: 0,
    tMax: 2 * Math.PI,
    domainText: 't ∈ [0, 2π]',
    equationText: 'r(t) = ((3.4 + 1.4cos 3t)cos 2t, 1.8sen 3t + 1.2, (3.4 + 1.4cos 3t)sen 2t)',
    evaluatePosition(t, target) {
      const r = 3.4 + 1.4 * Math.cos(3 * t);
      return target.set(
        r * Math.cos(2 * t),
        1.8 * Math.sin(3 * t) + 1.2,
        r * Math.sin(2 * t)
      );
    },
    evaluateFirstDerivative(t, target) {
      const r = 3.4 + 1.4 * Math.cos(3 * t);
      const dr = -4.2 * Math.sin(3 * t);
      const cos2 = Math.cos(2 * t);
      const sin2 = Math.sin(2 * t);
      return target.set(
        dr * cos2 - 2 * r * sin2,
        5.4 * Math.cos(3 * t),
        dr * sin2 + 2 * r * cos2
      );
    },
    evaluateSecondDerivative(t, target) {
      const r = 3.4 + 1.4 * Math.cos(3 * t);
      const dr = -4.2 * Math.sin(3 * t);
      const d2r = -12.6 * Math.cos(3 * t);
      const cos2 = Math.cos(2 * t);
      const sin2 = Math.sin(2 * t);
      return target.set(
        (d2r - 4 * r) * cos2 - 4 * dr * sin2,
        -16.2 * Math.sin(3 * t),
        (d2r - 4 * r) * sin2 + 4 * dr * cos2
      );
    }
  },

  sinusoidalSpiral: {
    id: 'sinusoidalSpiral',
    name: 'Espiral Sinusoidal 3D',
    tMin: 0,
    tMax: 4 * Math.PI,
    domainText: 't ∈ [0, 4π]',
    equationText: 'r(t) = (3.6cos t, 0.45t + 1.1sen 2t - 2.6, 3.6sen t)',
    evaluatePosition(t, target) {
      return target.set(
        3.6 * Math.cos(t),
        0.45 * t + 1.1 * Math.sin(2 * t) - 2.6,
        3.6 * Math.sin(t)
      );
    },
    evaluateFirstDerivative(t, target) {
      return target.set(
        -3.6 * Math.sin(t),
        0.45 + 2.2 * Math.cos(2 * t),
        3.6 * Math.cos(t)
      );
    },
    evaluateSecondDerivative(t, target) {
      return target.set(
        -3.6 * Math.cos(t),
        -4.4 * Math.sin(2 * t),
        -3.6 * Math.sin(t)
      );
    }
  },
  roseCurve3D: {
    id: 'roseCurve3D',
    name: 'Rosa Polar 3D (4 Pétalos)',
    tMin: 0,
    tMax: 2 * Math.PI,
    domainText: 't ∈ [0, 2π]',
    equationText: 'r(t) = (4.2cos 2t · cos t, 1.3sen 4t, 4.2cos 2t · sen t)',
    evaluatePosition(t, target) {
      const r = 4.2 * Math.cos(2 * t);
      return target.set(
        r * Math.cos(t),
        1.3 * Math.sin(4 * t),
        r * Math.sin(t)
      );
    },
    evaluateFirstDerivative(t, target) {
      const r = 4.2 * Math.cos(2 * t);
      const dr = -8.4 * Math.sin(2 * t);
      const cosT = Math.cos(t);
      const sinT = Math.sin(t);
      return target.set(
        dr * cosT - r * sinT,
        5.2 * Math.cos(4 * t),
        dr * sinT + r * cosT
      );
    },
    evaluateSecondDerivative(t, target) {
      const r = 4.2 * Math.cos(2 * t);
      const dr = -8.4 * Math.sin(2 * t);
      const d2r = -16.8 * Math.cos(2 * t);
      const cosT = Math.cos(t);
      const sinT = Math.sin(t);
      return target.set(
        (d2r - r) * cosT - 2 * dr * sinT,
        -20.8 * Math.sin(4 * t),
        (d2r - r) * sinT + 2 * dr * cosT
      );
    }
  },

  lissajous3D: {
    id: 'lissajous3D',
    name: 'Lissajous 3D (2:3:5)',
    tMin: 0,
    tMax: 2 * Math.PI,
    domainText: 't ∈ [0, 2π]',
    equationText: 'r(t) = (3.8sen 2t, 2.8sen 3t, 3.8sen(5t + 0.6))',
    evaluatePosition(t, target) {
      return target.set(
        3.8 * Math.sin(2 * t),
        2.8 * Math.sin(3 * t),
        3.8 * Math.sin(5 * t + 0.6)
      );
    },
    evaluateFirstDerivative(t, target) {
      return target.set(
        7.6 * Math.cos(2 * t),
        8.4 * Math.cos(3 * t),
        19.0 * Math.cos(5 * t + 0.6)
      );
    },
    evaluateSecondDerivative(t, target) {
      return target.set(
        -15.2 * Math.sin(2 * t),
        -25.2 * Math.sin(3 * t),
        -95.0 * Math.sin(5 * t + 0.6)
      );
    }
  },

  logarithmicSpiral3D: {
    id: 'logarithmicSpiral3D',
    name: 'Espiral Logarítmica 3D',
    tMin: 0,
    tMax: 3 * Math.PI,
    domainText: 't ∈ [0, 3π]',
    equationText: 'r(t) = (0.45e^(0.14t)cos t, 0.52t - 2.4, 0.45e^(0.14t)sen t)',
    evaluatePosition(t, target) {
      const k = 0.14;
      const r = 0.45 * Math.exp(k * t);
      return target.set(
        r * Math.cos(t),
        0.52 * t - 2.4,
        r * Math.sin(t)
      );
    },
    evaluateFirstDerivative(t, target) {
      const k = 0.14;
      const r = 0.45 * Math.exp(k * t);
      const dr = k * r;
      const cosT = Math.cos(t);
      const sinT = Math.sin(t);
      return target.set(
        dr * cosT - r * sinT,
        0.52,
        dr * sinT + r * cosT
      );
    },
    evaluateSecondDerivative(t, target) {
      const k = 0.14;
      const r = 0.45 * Math.exp(k * t);
      const dr = k * r;
      const d2r = k * dr;
      const cosT = Math.cos(t);
      const sinT = Math.sin(t);
      return target.set(
        (d2r - r) * cosT - 2 * dr * sinT,
        0,
        (d2r - r) * sinT + 2 * dr * cosT
      );
    }
  },

  vivianiCurve: {
    id: 'vivianiCurve',
    name: 'Curva de Viviani',
    tMin: -Math.PI,
    tMax: Math.PI,
    domainText: 't ∈ [-π, π]',
    equationText: 'r(t) = (2.2(1 + cos t) - 2.2, 4.4sen(t/2), 2.2sen t)',
    evaluatePosition(t, target) {
      const a = 2.2;
      return target.set(
        a * (1 + Math.cos(t)) - a,
        2 * a * Math.sin(t / 2),
        a * Math.sin(t)
      );
    },
    evaluateFirstDerivative(t, target) {
      const a = 2.2;
      return target.set(
        -a * Math.sin(t),
        a * Math.cos(t / 2),
        a * Math.cos(t)
      );
    },
    evaluateSecondDerivative(t, target) {
      const a = 2.2;
      return target.set(
        -a * Math.cos(t),
        -0.5 * a * Math.sin(t / 2),
        -a * Math.sin(t)
      );
    }
  }
};
