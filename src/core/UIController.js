/**
 * Gestiona los eventos del DOM, controles deslizantes, checkboxes y panel de telemetría.
 */
export class UIController {
  constructor(callbacks) {
    this.callbacks = callbacks;

    this.dom = {
      btnPlayPause: document.getElementById('btn-play-pause'),
      btnReset: document.getElementById('btn-reset'),
      selectCurve: document.getElementById('select-curve'),
      curveDomainLabel: document.getElementById('curve-domain-label'),
      curveEquationDisplay: document.getElementById('curve-equation-display'),

      sliderT: document.getElementById('slider-t'),
      labelTSlider: document.getElementById('label-t-slider'),
      sliderSpeed: document.getElementById('slider-speed'),
      labelSpeed: document.getElementById('label-speed'),

      chkVectorT: document.getElementById('chk-vector-t'),
      chkVectorN: document.getElementById('chk-vector-n'),
      chkVectorB: document.getElementById('chk-vector-b'),
      chkLabels: document.getElementById('chk-labels'),
      chkTrail: document.getElementById('chk-trail'),

      telemetryProgress: document.getElementById('telemetry-progress'),
      valT: document.getElementById('val-t'),
      valR: document.getElementById('val-r'),
      valDr: document.getElementById('val-dr'),
      valSpeedNorm: document.getElementById('val-speed-norm'),
      valTUnit: document.getElementById('val-T'),
      valNUnit: document.getElementById('val-N'),
      valBUnit: document.getElementById('val-B'),
      valKappa: document.getElementById('val-kappa'),
      valRadius: document.getElementById('val-radius'),

      btnOpenGuide: document.getElementById('btn-open-guide'),
      btnCloseGuide: document.getElementById('btn-close-guide'),
      guideModal: document.getElementById('guide-modal'),

      panelControls: document.getElementById('panel-controls'),
      panelTelemetry: document.getElementById('panel-telemetry'),
      btnMobileControls: document.getElementById('btn-mobile-controls'),
      btnMobileTelemetry: document.getElementById('btn-mobile-telemetry')
    };

    this._bindEvents();
  }

  _bindEvents() {
    this.dom.btnPlayPause.addEventListener('click', () => {
      this.callbacks.onTogglePlay();
    });

    this.dom.btnReset.addEventListener('click', () => {
      this.callbacks.onReset();
    });

    this.dom.selectCurve.addEventListener('change', (e) => {
      this.callbacks.onCurveChange(e.target.value);
    });

    this.dom.sliderT.addEventListener('input', (e) => {
      const normalizedT = parseFloat(e.target.value);
      this.callbacks.onManualTChange(normalizedT);
    });

    this.dom.sliderSpeed.addEventListener('input', (e) => {
      const speed = parseFloat(e.target.value);
      this.dom.labelSpeed.textContent = `${speed.toFixed(2)}x`;
      this.callbacks.onSpeedChange(speed);
    });

    const emitVisibility = () => {
      this.callbacks.onVisibilityChange(this.getVisibilityState());
    };

    this.dom.chkVectorT.addEventListener('change', emitVisibility);
    this.dom.chkVectorN.addEventListener('change', emitVisibility);
    this.dom.chkVectorB.addEventListener('change', emitVisibility);
    this.dom.chkLabels.addEventListener('change', emitVisibility);
    this.dom.chkTrail.addEventListener('change', emitVisibility);

    this.dom.btnOpenGuide.addEventListener('click', () => {
      this.dom.guideModal.classList.add('is-open');
    });

    this.dom.btnCloseGuide.addEventListener('click', () => {
      this.dom.guideModal.classList.remove('is-open');
    });

    this.dom.guideModal.addEventListener('click', (e) => {
      if (e.target === this.dom.guideModal) {
        this.dom.guideModal.classList.remove('is-open');
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.dom.guideModal.classList.contains('is-open')) {
        this.dom.guideModal.classList.remove('is-open');
      }
    });

    this.dom.btnMobileControls.addEventListener('click', () => {
      this.dom.panelControls.classList.remove('is-hidden-mobile');
      this.dom.panelTelemetry.classList.add('is-hidden-mobile');
    });

    this.dom.btnMobileTelemetry.addEventListener('click', () => {
      this.dom.panelTelemetry.classList.remove('is-hidden-mobile');
      this.dom.panelControls.classList.add('is-hidden-mobile');
    });
  }

  getVisibilityState() {
    return {
      showT: this.dom.chkVectorT.checked,
      showN: this.dom.chkVectorN.checked,
      showB: this.dom.chkVectorB.checked,
      showLabels: this.dom.chkLabels.checked,
      showTrail: this.dom.chkTrail.checked
    };
  }

  setPlayButtonState(isPlaying) {
    this.dom.btnPlayPause.textContent = isPlaying ? 'Pausar' : 'Iniciar';
  }

  updateCurveMetadata(curveDef) {
    this.dom.curveDomainLabel.textContent = curveDef.domainText;
    this.dom.curveEquationDisplay.textContent = curveDef.equationText;
  }

  _formatVec(vec, decimals = 2) {
    const fmt = (n) => {
      const clean = Math.abs(n) < 1e-6 ? 0 : n;
      return (clean >= 0 ? ' ' : '') + clean.toFixed(decimals);
    };
    return `(${fmt(vec.x)}, ${fmt(vec.y)}, ${fmt(vec.z)})`;
  }

  updateTelemetry(calcState, normalizedProgress) {
    const {
      t,
      position,
      firstDerivative,
      speedNorm,
      tangent,
      normal,
      binormal,
      curvature,
      radiusOfCurvature
    } = calcState;

    this.dom.sliderT.value = normalizedProgress.toFixed(5);
    this.dom.labelTSlider.textContent = `${t.toFixed(2)} rad`;
    this.dom.telemetryProgress.textContent = `${(normalizedProgress * 100).toFixed(1)}%`;

    const piMultiple = t / Math.PI;
    this.dom.valT.textContent = `${t.toFixed(3)} rad (${piMultiple.toFixed(2)} π)`;
    this.dom.valR.textContent = this._formatVec(position, 2);
    this.dom.valDr.textContent = this._formatVec(firstDerivative, 2);
    this.dom.valSpeedNorm.textContent = `${speedNorm.toFixed(3)} u/rad`;

    this.dom.valTUnit.textContent = this._formatVec(tangent, 3);
    this.dom.valNUnit.textContent = this._formatVec(normal, 3);
    this.dom.valBUnit.textContent = this._formatVec(binormal, 3);

    this.dom.valKappa.textContent = `${curvature.toFixed(4)} u⁻¹`;
    this.dom.valRadius.textContent = Number.isFinite(radiusOfCurvature)
      ? `${radiusOfCurvature.toFixed(3)} u`
      : '∞ (recta)';
  }
}
