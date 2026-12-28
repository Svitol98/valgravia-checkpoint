// Interactive Inspection Desk: draggable documents (mouse + touch), stamps, and Inspection Mode

import { t, getLang } from './i18n.js';
import { audio } from './audio.js';
import { getNationById, formatDate } from './lore.js';
import { renderPortrait, renderBodyScanCard } from './portrait.js';
import { evaluateInspectionPair } from './generator.js';

export class DeskController {
  constructor(callbacks) {
    this.cb = callbacks; // { onStamp, onDiscrepancyFound, onStatusMessage, getTraveler, getRules }
    this.surfaceEl = document.getElementById('desk-surface');
    this.statusEl = document.getElementById('inspect-banner');
    this.stampRackEl = document.getElementById('stamp-rack');
    this.citationSlotEl = document.getElementById('citation-slot');

    this.topZ = 10;
    this.docElements = [];
    this.inspectMode = false;
    this.firstSelection = null;
    this.stampRackOpen = false;
    this.armedStamp = null; // 'APPROVE' | 'DENY' | null
    this.inspectRegistry = new WeakMap();

    this._bindGlobalInspectClicks();
  }

  clearDesk() {
    this.surfaceEl.querySelectorAll('.doc-card').forEach((el) => el.remove());
    this.docElements = [];
    this.firstSelection = null;
    this.setInspectMode(false);
    this.setStampRackOpen(false);
    this.armedStamp = null;
    this.updateStampUI();
  }

  setInspectMode(active) {
    this.inspectMode = !!active;
    this.firstSelection = null;
    document.body.classList.toggle('inspect-mode', this.inspectMode);
    document.querySelectorAll('.inspect-selected').forEach((el) => el.classList.remove('inspect-selected'));
    const btn = document.getElementById('btn-inspect');
    if (btn) {
      btn.classList.toggle('active', this.inspectMode);
      btn.textContent = this.inspectMode ? t('btnInspectActive') : t('btnInspect');
    }
    if (this.inspectMode) {
      this.setStampRackOpen(false);
      this.showBanner(t('inspectPrompt1'), 'info');
    } else {
      this.hideBanner();
    }
  }

  toggleInspectMode() {
    audio.buttonClick();
    this.setInspectMode(!this.inspectMode);
  }

  setStampRackOpen(open) {
    this.stampRackOpen = !!open;
    if (this.stampRackOpen) {
      this.setInspectMode(false);
    } else {
      this.armedStamp = null;
    }
    if (this.stampRackEl) {
      this.stampRackEl.classList.toggle('open', this.stampRackOpen);
    }
    const btn = document.getElementById('btn-stamps');
    if (btn) btn.classList.toggle('active', this.stampRackOpen);
    this.updateStampUI();
  }

  toggleStampRack() {
    audio.buttonClick();
    this.setStampRackOpen(!this.stampRackOpen);
  }

  armStamp(type) {
    audio.buttonClick();
    this.armedStamp = this.armedStamp === type ? null : type;
    this.updateStampUI();
  }

  updateStampUI() {
    const appBtn = document.getElementById('stamp-arm-approve');
    const denBtn = document.getElementById('stamp-arm-deny');
    if (appBtn) appBtn.classList.toggle('armed', this.armedStamp === 'APPROVE');
    if (denBtn) denBtn.classList.toggle('armed', this.armedStamp === 'DENY');
    this.surfaceEl.classList.toggle('stamp-armed-approve', this.armedStamp === 'APPROVE');
    this.surfaceEl.classList.toggle('stamp-armed-deny', this.armedStamp === 'DENY');
  }

  showBanner(msg, tone = 'info') {
    if (!this.statusEl) return;
    this.statusEl.textContent = msg;
    this.statusEl.className = `inspect-banner visible ${tone}`;
  }

  hideBanner() {
    if (!this.statusEl) return;
    this.statusEl.className = 'inspect-banner';
  }

  /**
   * Registers any DOM element (on desk, booth, or rulebook) as an inspectable field.
   */
  registerInspectable(el, info) {
    if (!el) return;
    el.classList.add('inspectable');
    el.dataset.inspectKind = info.kind;
    this.inspectRegistry.set(el, info);
  }

  _bindGlobalInspectClicks() {
    document.addEventListener('click', (e) => {
      if (!this.inspectMode) return;
      const targetEl = e.target.closest('.inspectable');
      if (!targetEl) return;
      const info = this.inspectRegistry.get(targetEl);
      if (!info) return;

      e.stopPropagation();
      e.preventDefault();

      if (!this.firstSelection) {
        this.firstSelection = { el: targetEl, info };
        targetEl.classList.add('inspect-selected');
        audio.inspectSelect();
        this.showBanner(t('inspectPrompt2', { first: info.label }), 'info');
        return;
      }

      if (this.firstSelection.el === targetEl) {
        this.showBanner(t('inspectSame'), 'warn');
        return;
      }

      const first = this.firstSelection;
      first.el.classList.remove('inspect-selected');
      this.firstSelection = null;

      const traveler = this.cb.getTraveler();
      const rules = this.cb.getRules();
      const result = evaluateInspectionPair(first.info, info, traveler, rules);

      if (result.status === 'match') {
        audio.inspectMatch();
        this._flashElements([first.el, targetEl], 'flash-match');
        this.showBanner(t('inspectMatch'), 'match');
      } else if (result.status === 'mismatch') {
        audio.inspectMismatch();
        this._flashElements([first.el, targetEl], 'flash-mismatch');
        this.showBanner(
          t('inspectMismatch', { detail: t(result.reasonKey) }),
          'mismatch'
        );
        if (this.cb.onDiscrepancyFound) {
          this.cb.onDiscrepancyFound(result);
        }
      } else {
        audio.buttonClick();
        this.showBanner(t('inspectUnrelated'), 'warn');
      }
    });
  }

  _flashElements(els, cls) {
    els.forEach((el) => {
      el.classList.remove('flash-match', 'flash-mismatch');
      void el.offsetWidth;
      el.classList.add(cls);
      setTimeout(() => el.classList.remove(cls), 1400);
    });
  }

  _buildDocElement(doc) {
    if (doc.type === 'passport') return this._buildPassport(doc);
    if (doc.type === 'entry_permit') return this._buildEntryPermit(doc);
    if (doc.type === 'id_card') return this._buildIdCard(doc);
    if (doc.type === 'vaccine_cert') return this._buildVaccineCert(doc);
    if (doc.type === 'work_pass') return this._buildWorkPass(doc);
    if (doc.type === 'secret_note') return this._buildSecretNote(doc);
    if (doc.type === 'body_scan') return this._buildBodyScan(doc);
    return null;
  }

  renderDocuments(traveler) {
    this.clearDesk();
    if (!traveler) return;

    audio.paperRustle();
    traveler.documents.forEach((doc) => {
      const el = this._buildDocElement(doc);
      if (el) {
        el.style.zIndex = String(++this.topZ);
        this.surfaceEl.appendChild(el);
        this._makeDraggable(el, doc);
        this.docElements.push({ el, doc });
      }
    });

    this.arrangeDocuments(true);
  }

  /**
   * Slides a newly handed-over document (e.g. from pocket) or prints a body scan upward out of the bottom edge!
   */
  addDocument(doc) {
    if (!doc) return;
    const el = this._buildDocElement(doc);
    if (!el) return;

    el.style.zIndex = String(++this.topZ);
    this.surfaceEl.appendChild(el);
    this._makeDraggable(el, doc);
    this.docElements.push({ el, doc });

    const { w, h } = this.getUsableSurfaceSize();
    const cardW = el.offsetWidth || 260;
    const cardH = el.offsetHeight || 220;

    if (doc.type === 'body_scan') {
      // Position at the bottom-LEFT of the desk (always visible even when Rulebook is open on the right!)
      // so it physically prints UPWARD like a letter/slip from a printer slot!
      const left = Math.max(14, Math.min(w - cardW - 14, 24));
      const top = Math.max(12, h - cardH - 16);
      el.style.left = `${Math.round(left)}px`;
      el.style.top = `${Math.round(top)}px`;
      el.classList.add('printing-up');
      try {
        audio.scanPrinter();
      } catch {
        // never block printout display if audio fails
      }
      setTimeout(() => {
        el.classList.remove('printing-up');
      }, 1160);
    } else {
      audio.paperRustle();
      const left = Math.max(8, Math.min(w - cardW - 8, 22 + (this.docElements.length - 1) * 24));
      const top = Math.max(8, Math.min(h - cardH - 8, 22 + (this.docElements.length - 1) * 18));
      el.style.left = `${Math.round(left)}px`;
      el.style.top = `${Math.round(top)}px`;
    }
  }

  focusDocumentByType(type) {
    const entry = this.docElements.find((d) => d.doc.type === type);
    if (!entry) return false;
    entry.el.style.zIndex = String(++this.topZ);
    return true;
  }

  getUsableSurfaceSize() {
    const rect = this.surfaceEl.getBoundingClientRect();
    let w = Math.max(280, rect.width);
    const h = Math.max(220, rect.height);

    // Even mid-transition when rulebook opens, compute exact visible desk width left of the open book!
    if (document.body.classList.contains('rulebook-open') && window.innerWidth > 860) {
      const rb = document.getElementById('rulebook-drawer');
      const drawerW = rb && rb.offsetWidth > 200
        ? rb.offsetWidth + 14
        : Math.max(400, Math.min(510, window.innerWidth * 0.32));
      const visibleRight = window.innerWidth - drawerW;
      const availableLeftOfDrawer = visibleRight - rect.left;
      if (availableLeftOfDrawer > 240) {
        w = Math.min(w, availableLeftOfDrawer);
      }
    }
    return { w, h };
  }

  ensureDocumentsVisible() {
    if (this.docElements.length === 0) return;
    const { w, h } = this.getUsableSurfaceSize();
    let anyClipped = false;
    for (const { el } of this.docElements) {
      const left = parseFloat(el.style.left) || 0;
      const cardW = el.offsetWidth || 256;
      if (left + cardW > w - 6) {
        anyClipped = true;
        break;
      }
    }
    if (anyClipped) {
      this.arrangeDocuments(true);
    } else {
      // Clamp vertically if needed
      for (const { el } of this.docElements) {
        const top = parseFloat(el.style.top) || 0;
        const cardH = el.offsetHeight || 200;
        if (top + cardH > h - 6) {
          el.style.top = `${Math.max(8, h - cardH - 8)}px`;
        }
      }
    }
  }

  arrangeDocuments(stagger = false) {
    const { w, h } = this.getUsableSurfaceSize();
    const count = this.docElements.length;
    if (count === 0) return;

    if (!stagger) audio.paperRustle();

    const padX = 14;
    const padY = 12;
    const gapX = 14;
    const gapY = 12;
    const slotW = 282; // Compact left-aligned columns so papers stay close together & never hide behind Rulebook!

    const maxColsByWidth = Math.max(1, Math.floor((w - padX * 2 + gapX) / (slotW + gapX)));
    const cols = Math.min(3, count, maxColsByWidth);

    // Track bottom Y of each column so cards stack tightly without awkward overlap
    const colBottom = new Array(cols).fill(padY);

    this.docElements.forEach(({ el }, idx) => {
      const cardW = el.offsetWidth || 256;
      const cardH = el.offsetHeight || 200;

      // Pick shortest column (left-to-right tie-break) for tidy packing
      let col = idx % cols;
      if (idx >= cols) {
        let bestCol = 0;
        for (let c = 1; c < cols; c++) {
          if (colBottom[c] < colBottom[bestCol]) bestCol = c;
        }
        col = bestCol;
      }

      let left = padX + col * (slotW + gapX) + (stagger ? (idx % 2) * 4 : 0);
      let top = colBottom[col];

      // On narrow mobile screens, fan cards cleanly so every title & key field is accessible
      if (cols === 1 && w < 420) {
        left = Math.max(8, (w - cardW) / 2 + (idx - (count - 1) / 2) * 10);
        top = padY + idx * 54;
      }

      left = Math.max(6, Math.min(w - cardW - 8, left));
      top = Math.max(6, Math.min(Math.max(6, h - cardH - 6), top));

      el.style.left = `${Math.round(left)}px`;
      el.style.top = `${Math.round(top)}px`;
      colBottom[col] = top + cardH + gapY;
    });
  }

  applyStampToPassport(stampType, clickX = null, clickY = null) {
    const traveler = this.cb.getTraveler();
    if (!traveler) return;
    const passEntry = this.docElements.find((d) => d.doc.type === 'passport');
    if (!passEntry) return;

    const { el, doc } = passEntry;
    doc.stamp = stampType;
    audio.stamp(stampType === 'APPROVE');

    // Remove previous stamp mark and draw fresh one
    el.querySelectorAll('.ink-stamp').forEach((s) => s.remove());
    const mark = document.createElement('div');
    mark.className = `ink-stamp ${stampType === 'APPROVE' ? 'approve' : 'deny'}`;
    mark.textContent = stampType === 'APPROVE' ? t('stampApprove') : t('stampDeny');
    const rot = -10 + Math.random() * 14;
    mark.style.setProperty('--stamp-rot', `${rot.toFixed(1)}deg`);

    if (clickX !== null && clickY !== null) {
      const box = el.getBoundingClientRect();
      const relX = Math.max(22, Math.min(box.width - 110, clickX - box.left - 48));
      const relY = Math.max(24, Math.min(box.height - 46, clickY - box.top - 18));
      mark.style.left = `${relX}px`;
      mark.style.top = `${relY}px`;
    } else {
      mark.style.right = '14px';
      mark.style.bottom = '16px';
    }

    el.appendChild(mark);
    el.style.zIndex = String(++this.topZ);

    // Subtle desk impact shake
    this.surfaceEl.classList.remove('desk-shake');
    void this.surfaceEl.offsetWidth;
    this.surfaceEl.classList.add('desk-shake');

    if (this.cb.onStamp) this.cb.onStamp(stampType);
  }

  printCitation(title, detail, penaltyText, isWarning) {
    if (!this.citationSlotEl) return;
    audio.printerCitation();
    const slip = document.createElement('div');
    slip.className = `citation-slip ${isWarning ? 'warning' : 'penalty'}`;
    slip.innerHTML = `
      <div class="citation-top">
        <span>${title}</span>
        <button class="citation-close" type="button">×</button>
      </div>
      <div class="citation-body">${detail}</div>
      <div class="citation-foot">${penaltyText}</div>
    `;
    slip.querySelector('.citation-close').addEventListener('click', () => slip.remove());
    this.citationSlotEl.innerHTML = '';
    this.citationSlotEl.appendChild(slip);
    setTimeout(() => {
      if (slip.parentElement) slip.classList.add('settled');
    }, 50);
  }

  clearCitation() {
    if (this.citationSlotEl) this.citationSlotEl.innerHTML = '';
  }

  _makeDraggable(el, doc) {
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;

    el.addEventListener('pointerdown', (e) => {
      if (this.inspectMode) return;
      // If a stamp is armed and user clicks passport, stamp immediately!
      if (this.armedStamp && doc.type === 'passport') {
        e.preventDefault();
        e.stopPropagation();
        this.applyStampToPassport(this.armedStamp, e.clientX, e.clientY);
        return;
      }

      el.style.zIndex = String(++this.topZ);
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      origLeft = parseFloat(el.style.left) || 0;
      origTop = parseFloat(el.style.top) || 0;
      el.classList.add('dragging');
      try {
        el.setPointerCapture(e.pointerId);
      } catch {
        // ignore if unsupported
      }
    });

    el.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
      if (!moved) return;

      const { w, h } = this.getUsableSurfaceSize();
      const maxX = Math.max(0, w - el.offsetWidth);
      const maxY = Math.max(0, h - el.offsetHeight);
      const nextX = Math.max(0, Math.min(maxX, origLeft + dx));
      const nextY = Math.max(0, Math.min(maxY, origTop + dy));
      el.style.left = `${nextX}px`;
      el.style.top = `${nextY}px`;
    });

    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove('dragging');
      if (moved) audio.paperRustle();
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };

    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', endDrag);
  }

  _buildPassport(doc) {
    const nation = getNationById(doc.nationId);
    const el = document.createElement('div');
    el.className = `doc-card doc-passport ${doc.isFakeHandDrawn ? 'fake-crayon' : ''}`;
    el.style.setProperty('--nat-color', nation.color);
    el.style.setProperty('--nat-accent', nation.accent);

    el.innerHTML = `
      <div class="doc-header passport-header">
        <span class="doc-emblem">${nation.emblem}</span>
        <div class="doc-head-text">
          <div class="doc-type-label">${doc.isFakeHandDrawn ? t('docFakePassport') : t('docPassport')}</div>
          <div class="doc-nation-title" data-field="nation">${nation.name.toUpperCase()}</div>
        </div>
      </div>
      <div class="passport-body">
        <div class="passport-photo-wrap" data-field="photo">
          <canvas class="passport-photo-canvas" width="36" height="40"></canvas>
        </div>
        <div class="passport-fields">
          <div class="field-row" data-field="name">
            <span class="f-lbl">${t('lblName')}</span>
            <span class="f-val f-strong">${doc.name}</span>
          </div>
          <div class="field-grid-2">
            <div class="field-row" data-field="dob">
              <span class="f-lbl">${t('lblDob')}</span>
              <span class="f-val">${doc.dob}</span>
            </div>
            <div class="field-row" data-field="sex">
              <span class="f-lbl">${t('lblSex')}</span>
              <span class="f-val">${doc.sex}</span>
            </div>
          </div>
          <div class="field-row" data-field="city">
            <span class="f-lbl">${t('lblIssuingCity')}</span>
            <span class="f-val">${doc.issuingCity}</span>
          </div>
          <div class="field-row" data-field="expiry">
            <span class="f-lbl">${t('lblExpiry')}</span>
            <span class="f-val">${doc.expiryStr}</span>
          </div>
        </div>
      </div>
      <div class="passport-footer" data-field="no">
        <span class="f-lbl">${t('lblPassportNo')}</span>
        <span class="f-mono">${doc.passportNo}</span>
      </div>
    `;

    const canvas = el.querySelector('.passport-photo-canvas');
    renderPortrait(canvas, doc.photoFace, { mode: 'photo' });

    // Register inspectable fields
    this.registerInspectable(el.querySelector('[data-field="nation"]'), {
      kind: 'passport_nation',
      value: doc.nationId,
      label: `${t('docPassport')}: ${nation.name}`
    });
    this.registerInspectable(el.querySelector('[data-field="photo"]'), {
      kind: 'passport_photo',
      value: 'photo',
      label: `${t('docPassport')}: Photo`
    });
    this.registerInspectable(el.querySelector('[data-field="name"]'), {
      kind: 'passport_name',
      value: doc.name,
      label: `${t('docPassport')}: ${doc.name}`
    });
    this.registerInspectable(el.querySelector('[data-field="sex"]'), {
      kind: 'passport_sex',
      value: doc.sex,
      label: `${t('docPassport')}: ${t('lblSex')} ${doc.sex}`
    });
    this.registerInspectable(el.querySelector('[data-field="city"]'), {
      kind: 'passport_city',
      value: doc.issuingCity,
      label: `${t('docPassport')}: ${doc.issuingCity}`
    });
    this.registerInspectable(el.querySelector('[data-field="expiry"]'), {
      kind: 'passport_expiry',
      value: doc.expiryStr,
      label: `${t('docPassport')}: ${doc.expiryStr}`,
      meta: { date: doc.expiryDate }
    });
    this.registerInspectable(el.querySelector('[data-field="no"]'), {
      kind: 'passport_no',
      value: doc.passportNo,
      label: `${t('docPassport')}: ${doc.passportNo}`
    });

    if (doc.stamp) {
      // Restore stamp if re-rendered on language toggle
      const mark = document.createElement('div');
      mark.className = `ink-stamp ${doc.stamp === 'APPROVE' ? 'approve' : 'deny'}`;
      mark.textContent = doc.stamp === 'APPROVE' ? t('stampApprove') : t('stampDeny');
      mark.style.right = '14px';
      mark.style.bottom = '16px';
      el.appendChild(mark);
    }

    return el;
  }

  _buildEntryPermit(doc) {
    const lang = getLang();
    const el = document.createElement('div');
    el.className = 'doc-card doc-permit';
    const durLabel = lang === 'it'
      ? ['3 GIORNI', '14 GIORNI', '1 MESE', '3 MESI', '6 MESI', 'PERMANENTE'][doc.durationIdx]
      : ['3 DAYS', '14 DAYS', '1 MONTH', '3 MONTHS', '6 MONTHS', 'PERMANENT'][doc.durationIdx];

    el.innerHTML = `
      <div class="doc-header permit-header">
        <span>${t('docEntryPermit')}</span>
        <span class="doc-ministry-tag">M.O.A.</span>
      </div>
      <div class="doc-body-pad">
        <div class="field-row" data-field="name">
          <span class="f-lbl">${t('lblName')}</span>
          <span class="f-val f-strong">${doc.name}</span>
        </div>
        <div class="field-row" data-field="no">
          <span class="f-lbl">${t('lblPassportNo')}</span>
          <span class="f-mono">${doc.passportNo}</span>
        </div>
        <div class="field-grid-2">
          <div class="field-row" data-field="purpose">
            <span class="f-lbl">${t('lblPurpose')}</span>
            <span class="f-val">${t(`purpose_${doc.purpose}`)}</span>
          </div>
          <div class="field-row">
            <span class="f-lbl">${t('lblDuration')}</span>
            <span class="f-val">${durLabel}</span>
          </div>
        </div>
        <div class="field-row" data-field="expiry">
          <span class="f-lbl">${t('lblEnterBy')}</span>
          <span class="f-val">${doc.enterByStr}</span>
        </div>
        <div class="doc-seal-box ${doc.seal.valid ? 'seal-ok' : 'seal-bad'}" data-field="seal">
          <span class="seal-ring">◎</span>
          <span>${doc.seal.label}</span>
        </div>
      </div>
    `;

    this.registerInspectable(el.querySelector('[data-field="name"]'), {
      kind: 'permit_name',
      value: doc.name,
      label: `${t('docEntryPermit')}: ${doc.name}`
    });
    this.registerInspectable(el.querySelector('[data-field="no"]'), {
      kind: 'permit_no',
      value: doc.passportNo,
      label: `${t('docEntryPermit')}: ${doc.passportNo}`
    });
    this.registerInspectable(el.querySelector('[data-field="purpose"]'), {
      kind: 'permit_purpose',
      value: doc.purpose,
      label: `${t('docEntryPermit')}: ${t(`purpose_${doc.purpose}`)}`
    });
    this.registerInspectable(el.querySelector('[data-field="expiry"]'), {
      kind: 'permit_expiry',
      value: doc.enterByStr,
      label: `${t('docEntryPermit')}: ${doc.enterByStr}`,
      meta: { date: doc.enterByDate }
    });
    this.registerInspectable(el.querySelector('[data-field="seal"]'), {
      kind: 'doc_seal',
      value: doc.seal.id,
      label: `${t('docEntryPermit')}: ${doc.seal.label}`,
      meta: { seal: doc.seal }
    });

    return el;
  }

  _buildIdCard(doc) {
    const el = document.createElement('div');
    el.className = 'doc-card doc-idcard';
    el.innerHTML = `
      <div class="doc-header idcard-header">
        <span>${t('docIdCard')}</span>
        <span>${doc.district}</span>
      </div>
      <div class="doc-body-pad">
        <div class="field-row">
          <span class="f-lbl">${t('lblName')}</span>
          <span class="f-val f-strong">${doc.name}</span>
        </div>
        <div class="field-grid-2">
          <div class="field-row">
            <span class="f-lbl">${t('lblDob')}</span>
            <span class="f-val">${doc.dob}</span>
          </div>
          <div class="field-row" data-field="sex">
            <span class="f-lbl">${t('lblSex')}</span>
            <span class="f-val">${doc.sex}</span>
          </div>
        </div>
        <div class="field-grid-2">
          <div class="field-row" data-field="height">
            <span class="f-lbl">${t('lblHeight')}</span>
            <span class="f-val f-strong">${doc.height} cm</span>
          </div>
          <div class="field-row" data-field="weight">
            <span class="f-lbl">${t('lblWeight')}</span>
            <span class="f-val f-strong">${doc.weight} kg</span>
          </div>
        </div>
      </div>
    `;

    this.registerInspectable(el.querySelector('[data-field="sex"]'), {
      kind: 'id_sex',
      value: doc.sex,
      label: `${t('docIdCard')}: ${t('lblSex')} ${doc.sex}`
    });
    this.registerInspectable(el.querySelector('[data-field="height"]'), {
      kind: 'id_height',
      value: String(doc.height),
      label: `${t('docIdCard')}: ${doc.height} cm`,
      meta: { height: doc.height }
    });
    this.registerInspectable(el.querySelector('[data-field="weight"]'), {
      kind: 'id_weight',
      value: String(doc.weight),
      label: `${t('docIdCard')}: ${doc.weight} kg`,
      meta: { weight: doc.weight }
    });

    return el;
  }

  _buildVaccineCert(doc) {
    const el = document.createElement('div');
    el.className = 'doc-card doc-vaccine';
    el.innerHTML = `
      <div class="doc-header vaccine-header">
        <span>✚ ${t('docVaccine')}</span>
      </div>
      <div class="doc-body-pad">
        <div class="field-row">
          <span class="f-lbl">${t('lblName')}</span>
          <span class="f-val f-strong">${doc.name}</span>
        </div>
        <div class="field-row" data-field="vaccines">
          <span class="f-lbl">${t('lblVaccines')}</span>
          <div class="vax-list">
            ${doc.vaccines.map((v) => `<span class="vax-pill">✓ ${v}</span>`).join('')}
          </div>
        </div>
        <div class="doc-seal-box ${doc.seal.valid ? 'seal-ok' : 'seal-bad'}" data-field="seal">
          <span class="seal-ring">◎</span>
          <span>${doc.seal.label}</span>
        </div>
      </div>
    `;

    this.registerInspectable(el.querySelector('[data-field="vaccines"]'), {
      kind: 'vaccine_list',
      value: doc.vaccines.join(','),
      label: `${t('docVaccine')}: ${doc.vaccines.join(', ')}`,
      meta: { vaccines: doc.vaccines }
    });
    this.registerInspectable(el.querySelector('[data-field="seal"]'), {
      kind: 'doc_seal',
      value: doc.seal.id,
      label: `${t('docVaccine')}: ${doc.seal.label}`,
      meta: { seal: doc.seal }
    });

    return el;
  }

  _buildWorkPass(doc) {
    const lang = getLang();
    const el = document.createElement('div');
    el.className = 'doc-card doc-work';
    el.innerHTML = `
      <div class="doc-header work-header">
        <span>⚒ ${t('docWorkPass')}</span>
      </div>
      <div class="doc-body-pad">
        <div class="field-row">
          <span class="f-lbl">${t('lblName')}</span>
          <span class="f-val f-strong">${doc.name}</span>
        </div>
        <div class="field-row">
          <span class="f-lbl">${t('lblEmployer')}</span>
          <span class="f-val">${doc.employer}</span>
        </div>
        <div class="field-row">
          <span class="f-lbl">${t('lblField')}</span>
          <span class="f-val">${lang === 'it' ? doc.fieldIt : doc.fieldEn}</span>
        </div>
        <div class="field-row" data-field="expiry">
          <span class="f-lbl">${t('lblValidUntil')}</span>
          <span class="f-val">${doc.validUntilStr}</span>
        </div>
      </div>
    `;

    this.registerInspectable(el.querySelector('[data-field="expiry"]'), {
      kind: 'work_expiry',
      value: doc.validUntilStr,
      label: `${t('docWorkPass')}: ${doc.validUntilStr}`,
      meta: { date: doc.validUntilDate }
    });

    return el;
  }

  _buildSecretNote(doc) {
    const lang = getLang();
    const el = document.createElement('div');
    el.className = 'doc-card doc-note';
    el.innerHTML = `
      <div class="doc-header note-header">
        <span>${lang === 'it' ? doc.titleIt : doc.titleEn}</span>
      </div>
      <div class="doc-body-pad note-body">
        ${lang === 'it' ? doc.bodyIt : doc.bodyEn}
      </div>
    `;
    return el;
  }

  _buildBodyScan(doc) {
    const el = document.createElement('div');
    el.className = 'doc-card doc-scan';

    const itemText = doc.hasContraband
      ? `⚠ ${t(`contra_${doc.contrabandType || 'drugs'}`)}`
      : doc.benignItem
        ? t(`benign_${doc.benignItem}`)
        : `✓ ${t('scanClear')}`;

    el.innerHTML = `
      <div class="doc-header scan-header">
        <span>☢ ${t('docBodyScan')}</span>
        <span>${doc.weight} kg</span>
      </div>
      <div class="scan-body">
        <canvas class="body-scan-canvas" width="96" height="64"></canvas>
        <div class="scan-readout">
          <div class="field-row scan-field" data-field="scan_sex">
            <span class="f-lbl">${t('scanAnatSex')}</span>
            <span class="f-val f-strong">${doc.sex}</span>
          </div>
          <div class="field-row scan-field ${doc.hasContraband ? 'scan-danger' : 'scan-ok'}" data-field="scan_contraband">
            <span class="f-lbl">${t('scanItemsLbl')}</span>
            <span class="f-val f-strong">${itemText}</span>
          </div>
        </div>
      </div>
    `;

    const canvas = el.querySelector('.body-scan-canvas');
    renderBodyScanCard(canvas, {
      sex: doc.sex,
      hasContraband: doc.hasContraband,
      contrabandType: doc.contrabandType,
      benignItem: doc.benignItem
    });

    this.registerInspectable(el.querySelector('[data-field="scan_sex"]'), {
      kind: 'scan_sex',
      value: doc.sex,
      label: `${t('docBodyScan')}: ${t('lblSex')} ${doc.sex}`
    });
    this.registerInspectable(el.querySelector('[data-field="scan_contraband"]'), {
      kind: 'scan_contraband',
      value: doc.hasContraband ? (doc.contrabandType || 'contraband') : 'clean',
      label: `${t('docBodyScan')}: ${itemText}`
    });

    return el;
  }
}
