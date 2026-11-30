import * as THREE from 'three';
import { CURVE_DEFINITIONS } from '../data/curveDefinitions.js';
/**
 * Motor matemático de cálculo vectorial.
 */
export class VectorCalculusEngine {
  constructor() {
    this.curve = CURVE_DEFINITIONS.conicalHelix;
    this.state = {
      t: 0,
      position: new THREE.Vector3(),
      firstDerivative: new THREE.Vector3(),
      secondDerivative: new THREE.Vector3(),
      tangent: new THREE.Vector3(0, 1, 0),
      normal: new THREE.Vector3(1, 0, 0),
      binormal: new THREE.Vector3(0, 0, 1),
      speedNorm: 0,
      curvature: 0,
      radiusOfCurvature: Infinity,
      isDegenerate: false
    };

    this._crossProduct = new THREE.Vector3();
    this._fallbackAxis = new THREE.Vector3();
  }

  setCurve(curveKey) {
    if (CURVE_DEFINITIONS[curveKey]) {
      this.curve = CURVE_DEFINITIONS[curveKey];
    }
  }

  evaluateAt(t) {
    const s = this.state;
    const epsilon = 1e-7;
    s.t = t;

    this.curve.evaluatePosition(t, s.position);
    this.curve.evaluateFirstDerivative(t, s.firstDerivative);
    this.curve.evaluateSecondDerivative(t, s.secondDerivative);

    const speed = s.firstDerivative.length();
    s.speedNorm = speed;

    if (speed < epsilon) {
      s.isDegenerate = true;
      s.tangent.set(0, 1, 0);
      s.normal.set(1, 0, 0);
      s.binormal.set(0, 0, 1);
      s.curvature = 0;
      s.radiusOfCurvature = Infinity;
      return s;
    }

    s.tangent.copy(s.firstDerivative).divideScalar(speed);

    this._crossProduct.crossVectors(s.firstDerivative, s.secondDerivative);
    const crossNorm = this._crossProduct.length();

    const speedCubed = speed * speed * speed;
    s.curvature = crossNorm / speedCubed;
    s.radiusOfCurvature = s.curvature > epsilon ? 1 / s.curvature : Infinity;

    if (crossNorm < epsilon) {
      s.isDegenerate = true;
      if (Math.abs(s.tangent.y) < 0.9) {
        this._fallbackAxis.set(0, 1, 0);
      } else {
        this._fallbackAxis.set(1, 0, 0);
      }
      s.binormal.crossVectors(s.tangent, this._fallbackAxis).normalize();
      s.normal.crossVectors(s.binormal, s.tangent).normalize();
    } else {
      s.isDegenerate = false;
      s.binormal.copy(this._crossProduct).divideScalar(crossNorm);
      s.normal.crossVectors(s.binormal, s.tangent).normalize();
    }

    return s;
  }
}
