import * as THREE from 'three'
/**
 * Modelo 3D del cohete 
 */
export class RocketEntity {
  constructor(scene) {
    this.root = new THREE.Group();
    this.flameGroup = new THREE.Group();
    this._upAxis = new THREE.Vector3(0, 1, 0);

    this._buildGeometry();
    scene.add(this.root);
  }

  _buildGeometry() {
    const hullMaterial = new THREE.MeshStandardMaterial({
      color: 0xe2e6ee,
      roughness: 0.35,
      metalness: 0.25
    });

    const accentMaterial = new THREE.MeshStandardMaterial({
      color: 0xc94a4a,
      roughness: 0.45,
      metalness: 0.15
    });

    const darkMetalMaterial = new THREE.MeshStandardMaterial({
      color: 0x2c313c,
      roughness: 0.5,
      metalness: 0.6
    });

    const bodyGeo = new THREE.CylinderGeometry(0.16, 0.18, 0.95, 24);
    const bodyMesh = new THREE.Mesh(bodyGeo, hullMaterial);
    this.root.add(bodyMesh);

    const bandGeo = new THREE.CylinderGeometry(0.163, 0.163, 0.1, 24);
    const bandMesh = new THREE.Mesh(bandGeo, accentMaterial);
    bandMesh.position.y = 0.32;
    this.root.add(bandMesh);

    const noseGeo = new THREE.ConeGeometry(0.16, 0.42, 24);
    const noseMesh = new THREE.Mesh(noseGeo, accentMaterial);
    noseMesh.position.y = 0.475 + 0.21;
    this.root.add(noseMesh);

    const nozzleGeo = new THREE.CylinderGeometry(0.11, 0.15, 0.16, 20);
    const nozzleMesh = new THREE.Mesh(nozzleGeo, darkMetalMaterial);
    nozzleMesh.position.y = -0.475 - 0.08;
    this.root.add(nozzleMesh);

    const finShape = new THREE.Shape();
    finShape.moveTo(0, 0);
    finShape.lineTo(0.22, -0.14);
    finShape.lineTo(0.22, -0.34);
    finShape.lineTo(0, -0.28);
    finShape.closePath();

    const finGeo = new THREE.ExtrudeGeometry(finShape, {
      depth: 0.02,
      bevelEnabled: false
    });
    finGeo.translate(0, 0, -0.01);

    for (let i = 0; i < 4; i++) {
      const finMesh = new THREE.Mesh(finGeo, accentMaterial);
      finMesh.position.y = -0.18;
      finMesh.rotation.y = (i * Math.PI) / 2;
      finMesh.position.x = Math.cos(finMesh.rotation.y) * 0.15;
      finMesh.position.z = -Math.sin(finMesh.rotation.y) * 0.15;
      this.root.add(finMesh);
    }

    const outerFlameGeo = new THREE.ConeGeometry(0.135, 0.72, 20, 1, true);
    outerFlameGeo.translate(0, -0.36, 0);
    const outerFlameMat = new THREE.MeshBasicMaterial({
      color: 0xff6b1a,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this.outerFlameMesh = new THREE.Mesh(outerFlameGeo, outerFlameMat);

    const midFlameGeo = new THREE.ConeGeometry(0.095, 0.5, 18, 1, true);
    midFlameGeo.translate(0, -0.25, 0);
    const midFlameMat = new THREE.MeshBasicMaterial({
      color: 0xffbe2e,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this.midFlameMesh = new THREE.Mesh(midFlameGeo, midFlameMat);

    const coreFlameGeo = new THREE.ConeGeometry(0.055, 0.28, 16);
    coreFlameGeo.translate(0, -0.14, 0);
    const coreFlameMat = new THREE.MeshBasicMaterial({
      color: 0xfff7d6,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.coreFlameMesh = new THREE.Mesh(coreFlameGeo, coreFlameMat);

    this.flameGroup.position.y = -0.635;
    this.flameGroup.add(this.outerFlameMesh, this.midFlameMesh, this.coreFlameMesh);
    this.root.add(this.flameGroup);
  }

  updateTransform(position, tangent, isPlaying, elapsedSeconds) {
    this.root.position.copy(position);
    this.root.quaternion.setFromUnitVectors(this._upAxis, tangent);

    this.flameGroup.visible = true;

    if (isPlaying) {
      const waveA = Math.sin(elapsedSeconds * 31);
      const waveB = Math.sin(elapsedSeconds * 53 + 1.4);
      const jitter = 0.14 * waveA + 0.07 * waveB;

      const lengthScale = 1.04 + jitter;
      const widthScale = 1.0 - 0.08 * waveA;

      this.outerFlameMesh.scale.set(widthScale, lengthScale, widthScale);
      this.outerFlameMesh.rotation.y = elapsedSeconds * 14;

      this.midFlameMesh.scale.set(
        widthScale * 0.96,
        lengthScale * (0.94 + 0.06 * waveB),
        widthScale * 0.96
      );
      this.midFlameMesh.rotation.y = -elapsedSeconds * 19;

      this.coreFlameMesh.scale.set(
        1.0 - 0.05 * waveB,
        0.92 + 0.08 * waveA,
        1.0 - 0.05 * waveB
      );
    } else {
      this.outerFlameMesh.scale.set(0.72, 0.36, 0.72);
      this.outerFlameMesh.rotation.y = 0;

      this.midFlameMesh.scale.set(0.7, 0.34, 0.7);
      this.midFlameMesh.rotation.y = 0;

      this.coreFlameMesh.scale.set(0.7, 0.32, 0.7);
    }
  }
}