import { VectorCalculusEngine } from './VectorCalculusEngine.js';
import { SceneManager } from './SceneManager.js';
import { RocketEntity } from './RocketEntity.js';
import { TrajectoryVisualizer } from './TrajectoryVisualizer.js';
import { UIController } from './UIController.js';
/**
 * Orquestador principal de la simulación y ciclo de renderizado.
 */
export class SimulationApp {
  constructor() {
    this.isPlaying = true;
    this.speedMultiplier = 1.0;
    this.normalizedT = 0;
    this.baseAngularRate = 0.085;
    this.lastFrameTime = performance.now();
    this.elapsedSeconds = 0;

    this.mathEngine = new VectorCalculusEngine();
    this.sceneManager = new SceneManager(
      document.getElementById('viewport-container'),
      document.getElementById('labels-layer')
    );
    this.rocket = new RocketEntity(this.sceneManager.scene);
    this.visualizer = new TrajectoryVisualizer(this.sceneManager.scene);

    this.ui = new UIController({
      onTogglePlay: () => this.togglePlay(),
      onReset: () => this.reset(),
      onCurveChange: (key) => this.changeCurve(key),
      onManualTChange: (normT) => this.setManualProgress(normT),
      onSpeedChange: (speed) => { this.speedMultiplier = speed; },
      onVisibilityChange: () => this.syncSimulationState()
    });

    this.changeCurve('conicalHelix');
    window.addEventListener('resize', () => this.sceneManager.onResize());
    requestAnimationFrame((now) => this.animate(now));
  }

  togglePlay() {
    this.isPlaying = !this.isPlaying;
    this.ui.setPlayButtonState(this.isPlaying);
  }

  reset() {
    this.normalizedT = 0;
    this.syncSimulationState();
  }

  changeCurve(curveKey) {
    this.mathEngine.setCurve(curveKey);
    this.normalizedT = 0;
    this.visualizer.rebuildCurveGeometry(this.mathEngine.curve);
    this.ui.updateCurveMetadata(this.mathEngine.curve);
    this.syncSimulationState();
  }

  setManualProgress(normT) {
    this.normalizedT = Math.min(1, Math.max(0, normT));
    this.syncSimulationState();
  }

  syncSimulationState() {
    const curve = this.mathEngine.curve;
    const currentT = curve.tMin + this.normalizedT * (curve.tMax - curve.tMin);
    const calcState = this.mathEngine.evaluateAt(currentT);

    this.rocket.updateTransform(
      calcState.position,
      calcState.tangent,
      this.isPlaying,
      this.elapsedSeconds
    );

    this.visualizer.updateFrame(
      calcState,
      this.normalizedT,
      this.ui.getVisibilityState()
    );

    this.ui.updateTelemetry(calcState, this.normalizedT);
  }

  animate(now) {
    requestAnimationFrame((nextNow) => this.animate(nextNow));

    const deltaSeconds = Math.min((now - this.lastFrameTime) / 1000, 0.1);
    this.lastFrameTime = now;
    this.elapsedSeconds += deltaSeconds;

    if (this.isPlaying) {
      this.normalizedT += deltaSeconds * this.baseAngularRate * this.speedMultiplier;
      if (this.normalizedT > 1) {
        this.normalizedT %= 1;
      }
      this.syncSimulationState();
    } else {
      this.rocket.updateTransform(
        this.mathEngine.state.position,
        this.mathEngine.state.tangent,
        false,
        this.elapsedSeconds
      );
    }

    this.sceneManager.render();
  }
}
