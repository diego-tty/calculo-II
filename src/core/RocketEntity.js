import * as THREE from 'three'
/**
 * Modelo 3D del cohete 
 */
export class RocketEntity {
  constructor(scene) {
    this.root = new THREE.Group();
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

    const flameGeo = new THREE.ConeGeometry(0.11, 0.58, 18);
    flameGeo.translate(0, -0.29, 0);
    const flameMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.82
    });
    this.flameMesh = new THREE.Mesh(flameGeo, flameMat);
    this.flameMesh.position.y = -0.62;
    this.root.add(this.flameMesh);
  }

  updateTransform(position, tangent, isPlaying, elapsedSeconds) {
    this.root.position.copy(position);
    this.root.quaternion.setFromUnitVectors(this._upAxis, tangent);

    if (isPlaying) {
      const pulse = 0.92 + 0.18 * Math.sin(elapsedSeconds * 28);
      this.flameMesh.visible = true;
      this.flameMesh.scale.set(1, pulse, 1);
    } else {
      this.flameMesh.visible = true;
      this.flameMesh.scale.set(0.75, 0.42, 0.75);
    }
  }
}
