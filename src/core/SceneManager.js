import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';

/**
 * Administra la escena 3D
 */
export class SceneManager {
  constructor(viewportEl, labelsEl) {
    this.viewportEl = viewportEl;
    this.labelsEl = labelsEl;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0f1115);

    const width = window.innerWidth;
    const height = window.innerHeight;

    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 200);
    this.camera.position.set(10.5, 7.5, 11.5);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.viewportEl.appendChild(this.renderer.domElement);

    this.labelRenderer = new CSS2DRenderer();
    this.labelRenderer.setSize(width, height);
    this.labelsEl.appendChild(this.labelRenderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.minDistance = 3;
    this.controls.maxDistance = 45;
    this.controls.target.set(0, 0.2, 0);

    this._setupLighting();
    this._setupSpatialReference();
  }

  _setupLighting() {
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.72);
    this.scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
    keyLight.position.set(12, 18, 10);
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x8fa8c8, 0.45);
    rimLight.position.set(-10, -6, -12);
    this.scene.add(rimLight);
  }

  _setupSpatialReference() {
    const baseY = -4.2;
    const gridHelper = new THREE.GridHelper(18, 18, 0x2b313d, 0x1c2028);
    gridHelper.position.y = baseY;
    this.scene.add(gridHelper);

    const axisLength = 5.5;
    const axisMaterial = new THREE.LineBasicMaterial({ color: 0x3a4150 });

    const createAxisLine = (endVec, labelText) => {
      const geometry = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        endVec
      ]);
      const line = new THREE.Line(geometry, axisMaterial);
      this.scene.add(line);

      const div = document.createElement('div');
      div.className = 'axis-label';
      div.textContent = labelText;
      const labelObj = new CSS2DObject(div);
      labelObj.position.copy(endVec).multiplyScalar(1.06);
      this.scene.add(labelObj);
    };

    createAxisLine(new THREE.Vector3(axisLength, 0, 0), '+X');
    createAxisLine(new THREE.Vector3(0, axisLength, 0), '+Y');
    createAxisLine(new THREE.Vector3(0, 0, axisLength), '+Z');
  }

  onResize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.labelRenderer.setSize(width, height);
  }

  render() {
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
    this.labelRenderer.render(this.scene, this.camera);
  }
}
