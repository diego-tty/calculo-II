import * as THREE from 'three'
import { CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
/**
 * Renderiza la trayectoria completa 
 * y las flechas 3D del Marco de Frenet-Serret {T, N, B} con sus etiquetas.
 */
export class TrajectoryVisualizer {
  constructor(scene) {
    this.scene = scene;
    this.sampleCount = 600;
    this.arrowLength = 1.65;
    this._upAxis = new THREE.Vector3(0, 1, 0);
    this._buildCurveLines();
    this._buildFrenetFrame();
  }

  _buildCurveLines() {
    const positions = new Float32Array((this.sampleCount + 1) * 3);

    this.fullCurveGeo = new THREE.BufferGeometry();
    this.fullCurveGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const fullCurveMat = new THREE.LineBasicMaterial({
      color: 0x3e4656,
      transparent: true,
      opacity: 0.7
    });
    this.fullCurveLine = new THREE.Line(this.fullCurveGeo, fullCurveMat);
    this.scene.add(this.fullCurveLine);

    this.traversedGeo = new THREE.BufferGeometry();
    this.traversedGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions.length), 3));
    const traversedMat = new THREE.LineBasicMaterial({
      color: 0xd0d7e5
    });
    this.traversedLine = new THREE.Line(this.traversedGeo, traversedMat);
    this.scene.add(this.traversedLine);

    const pointGeo = new THREE.SphereGeometry(0.065, 16, 16);
    const pointMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.originMarker = new THREE.Mesh(pointGeo, pointMat);
    this.scene.add(this.originMarker);
  }

  _createVectorArrow(hexColor, labelText, cssModifier) {
    const group = new THREE.Group();
    const shaftRadius = 0.024;
    const headLength = 0.28;
    const headRadius = 0.072;
    const shaftLength = this.arrowLength - headLength;

    const material = new THREE.MeshBasicMaterial({ color: hexColor });

    const shaftGeo = new THREE.CylinderGeometry(shaftRadius, shaftRadius, shaftLength, 14);
    shaftGeo.translate(0, shaftLength / 2, 0);
    const shaftMesh = new THREE.Mesh(shaftGeo, material);

    const headGeo = new THREE.ConeGeometry(headRadius, headLength, 16);
    headGeo.translate(0, shaftLength + headLength / 2, 0);
    const headMesh = new THREE.Mesh(headGeo, material);

    group.add(shaftMesh, headMesh);

    const labelDiv = document.createElement('div');
    labelDiv.className = `vector-label ${cssModifier}`;
    labelDiv.textContent = labelText;
    const labelObj = new CSS2DObject(labelDiv);
    labelObj.position.set(0, this.arrowLength + 0.22, 0);
    group.add(labelObj);

    this.scene.add(group);
    return { group, labelObj };
  }

  _buildFrenetFrame() {
    this.arrowT = this._createVectorArrow(0xe05252, 'T', 'vector-label--t');
    this.arrowN = this._createVectorArrow(0x38b27b, 'N', 'vector-label--n');
    this.arrowB = this._createVectorArrow(0x4b8df8, 'B', 'vector-label--b');
  }

  rebuildCurveGeometry(curveDef) {
    const fullAttr = this.fullCurveGeo.getAttribute('position');
    const travAttr = this.traversedGeo.getAttribute('position');
    const tempVec = new THREE.Vector3();

    for (let i = 0; i <= this.sampleCount; i++) {
      const alpha = i / this.sampleCount;
      const t = curveDef.tMin + alpha * (curveDef.tMax - curveDef.tMin);
      curveDef.evaluatePosition(t, tempVec);

      fullAttr.setXYZ(i, tempVec.x, tempVec.y, tempVec.z);
      travAttr.setXYZ(i, tempVec.x, tempVec.y, tempVec.z);
    }

    fullAttr.needsUpdate = true;
    travAttr.needsUpdate = true;
    this.fullCurveGeo.computeBoundingSphere();
    this.traversedGeo.computeBoundingSphere();
  }

  updateFrame(calcState, normalizedProgress, visibilityOptions) {
    const { position, tangent, normal, binormal } = calcState;

    this.originMarker.position.copy(position);

    this.traversedLine.visible = visibilityOptions.showTrail;
    if (visibilityOptions.showTrail) {
      const drawCount = Math.max(2, Math.floor(normalizedProgress * (this.sampleCount + 1)));
      this.traversedGeo.setDrawRange(0, drawCount);
    }

    const updateArrow = (arrow, dirVec, isVisible) => {
      arrow.group.visible = isVisible;
      arrow.labelObj.visible = isVisible && visibilityOptions.showLabels;
      if (isVisible) {
        arrow.group.position.copy(position);
        arrow.group.quaternion.setFromUnitVectors(this._upAxis, dirVec);
      }
    };

    updateArrow(this.arrowT, tangent, visibilityOptions.showT);
    updateArrow(this.arrowN, normal, visibilityOptions.showN);
    updateArrow(this.arrowB, binormal, visibilityOptions.showB);
  }
}
