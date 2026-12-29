// Interactive Inspection Desk: draggable documents (mouse + touch), stamps, and Inspection Mode

import { t, getLang } from './i18n.js';
import { audio } from './audio.js';
import { getNationById, formatDate } from './lore.js';
import { getPostingForDay } from './story.js';
import { renderPortrait, renderBodyScanCard } from './portrait.js';
import { evaluateInspectionPair } from './generator.js';

export class DeskController {
  constructor(callbacks) {
    this.cb = callbacks; // { onStamp, onDiscrepancyFound, onStatusMessage, getTraveler, getRules }
    this.surfaceEl = document.getElementById('desk-surface');
    this.statusEl = document.getElementById('inspect-banner');
    this.stampRackEl = document.getElementById('stamp-rack');
    this.stampGhostEl = document.getElementById('stamp-drag-ghost');
    this.citationSlotEl = document.getElementById('citation-slot');

    this.topZ = 10;
    this.docElements = [];
    this.inspectMode = false;
    this.firstSelection = null;
    this.stampRackOpen = false;
    this.armedStamp = null; // 'APPROVE' | 'DENY' | null
    this.justDraggedStamp = false;
    this.inspectRegistry = new WeakMap();

    this._bindGlobalInspectClicks();
    this._bindPhysicalStampDrag();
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
    if (this.justDraggedStamp) {
      this.justDraggedStamp = false;
      return;
    }
    audio.buttonClick();
    this.armedStamp = this.armedStamp === type ? null : type;
    this.updateStampUI();
  }

  _getFloatingStampSvg(type) {
    const isApp = type === 'APPROVE';
    const band = isApp ? '#2d7a38' : '#a82a24';
    const bandDark = isApp ? '#183f1d' : '#4d110e';
    const wood = isApp ? '#6b4729' : '#633a27';
    const woodTop = isApp ? '#704a2b' : '#693c28';
    const woodNeck = isApp ? '#5c3b20' : '#542e1e';
    const rubber = isApp ? '#276e32' : '#99231d';
    const label = isApp ? t('stampApprove') : t('stampDeny');
    return `
      <svg class="ghost-stamp-svg" viewBox="0 0 112 56" width="118" height="59" aria-hidden="true">
        <ellipse cx="56" cy="9" rx="14" ry="7.5" fill="${woodTop}" stroke="#26150a" stroke-width="1.6"/>
        <ellipse cx="53" cy="7.5" rx="6" ry="2.6" fill="#a87549" opacity="0.65"/>
        <path d="M47 14 C48 21 48 25 44 29 L68 29 C64 25 64 21 65 14 Z" fill="${woodNeck}" stroke="#26150a" stroke-width="1.6"/>
        <rect x="44" y="24" width="24" height="4.5" rx="1" fill="${band}" stroke="${bandDark}" stroke-width="1"/>
        <rect x="42" y="28.5" width="28" height="4" rx="1" fill="#cfa955" stroke="#5a471d" stroke-width="1"/>
        <rect x="16" y="32.5" width="80" height="12" rx="2" fill="${wood}" stroke="#26150a" stroke-width="1.6"/>
        <rect x="19" y="34" width="74" height="3" fill="#9a6b44" opacity="0.5"/>
        <rect x="20" y="44.5" width="72" height="6" rx="1" fill="${rubber}" stroke="${bandDark}" stroke-width="1.2"/>
      </svg>
      <div class="ghost-stamp-tag ${isApp ? 'approve' : 'deny'}">${label}</div>
    `;
  }

  _playStampSlamAt(stampType, clientX, clientY) {
    if (!this.stampGhostEl) return;
    this.stampGhostEl.innerHTML = this._getFloatingStampSvg(stampType);
    this.stampGhostEl.className = `stamp-drag-ghost visible slamming ${stampType === 'APPROVE' ? 'approve' : 'deny'}`;
    this.stampGhostEl.style.left = `${clientX}px`;
    this.stampGhostEl.style.top = `${clientY}px`;
    clearTimeout(this._slamTimer);
    this._slamTimer = setTimeout(() => {
      if (this.stampGhostEl) {
        this.stampGhostEl.className = 'stamp-drag-ghost';
      }
    }, 260);
  }

  _bindPhysicalStampDrag() {
    const tools = [
      document.getElementById('stamp-arm-approve'),
      document.getElementById('stamp-arm-deny')
    ].filter(Boolean);

    tools.forEach((btn) => {
      const stampType = btn.dataset.stamp || (btn.id.includes('approve') ? 'APPROVE' : 'DENY');
      let dragging = false;
      let moved = false;
      let startX = 0;
      let startY = 0;

      const getPassportEntry = () => this.docElements.find((d) => d.doc.type === 'passport');

      const isOverPassport = (cx, cy) => {
        const entry = getPassportEntry();
        if (!entry) return false;
        const r = entry.el.getBoundingClientRect();
        const pad = 22;
        return cx >= r.left - pad && cx <= r.right + pad && cy >= r.top - pad && cy <= r.bottom + pad;
      };

      const clearTargetHighlight = () => {
        const entry = getPassportEntry();
        if (entry) entry.el.classList.remove('stamp-drop-target', 'approve', 'deny');
      };

      btn.addEventListener('pointerdown', (e) => {
        if (e.button && e.button !== 0) return;
        dragging = true;
        moved = false;
        startX = e.clientX;
        startY = e.clientY;
        try {
          btn.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      });

      btn.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (!moved && Math.hypot(dx, dy) > 7) {
          moved = true;
          this.justDraggedStamp = true;
          btn.classList.add('lifted');
          if (this.stampGhostEl) {
            this.stampGhostEl.innerHTML = this._getFloatingStampSvg(stampType);
            this.stampGhostEl.className = `stamp-drag-ghost visible ${stampType === 'APPROVE' ? 'approve' : 'deny'}`;
          }
        }
        if (!moved) return;
        if (this.stampGhostEl) {
          this.stampGhostEl.style.left = `${e.clientX}px`;
          this.stampGhostEl.style.top = `${e.clientY}px`;
        }
        const entry = getPassportEntry();
        if (entry) {
          const over = isOverPassport(e.clientX, e.clientY);
          entry.el.classList.toggle('stamp-drop-target', over);
          entry.el.classList.toggle('approve', over && stampType === 'APPROVE');
          entry.el.classList.toggle('deny', over && stampType === 'DENY');
        }
      });

      const finish = (e, cancelled = false) => {
        if (!dragging) return;
        dragging = false;
        btn.classList.remove('lifted');
        clearTargetHighlight();
        try {
          btn.releasePointerCapture(e.pointerId);
        } catch {
          // ignore
        }
        if (moved) {
          if (!cancelled && isOverPassport(e.clientX, e.clientY)) {
            this.applyStampToPassport(stampType, e.clientX, e.clientY);
          } else if (this.stampGhostEl) {
            this.stampGhostEl.className = 'stamp-drag-ghost';
          }
          setTimeout(() => {
            this.justDraggedStamp = false;
          }, 60);
        }
      };

      btn.addEventListener('pointerup', (e) => finish(e, false));
      btn.addEventListener('pointercancel', (e) => finish(e, true));
    });

    // When a stamp is armed via click (desktop mouse), hover the physical rubber stamp over the desk!
    this.surfaceEl.addEventListener('pointermove', (e) => {
      if (!this.armedStamp || e.pointerType !== 'mouse' || !this.stampGhostEl) return;
      if (this.stampGhostEl.classList.contains('slamming')) return;
      if (!this.stampGhostEl.classList.contains('visible') || this.stampGhostEl.dataset.armed !== this.armedStamp) {
        this.stampGhostEl.innerHTML = this._getFloatingStampSvg(this.armedStamp);
        this.stampGhostEl.dataset.armed = this.armedStamp;
        this.stampGhostEl.className = `stamp-drag-ghost visible ${this.armedStamp === 'APPROVE' ? 'approve' : 'deny'}`;
      }
      this.stampGhostEl.style.left = `${e.clientX}px`;
      this.stampGhostEl.style.top = `${e.clientY}px`;
    });

    this.surfaceEl.addEventListener('pointerleave', () => {
      if (this.stampGhostEl && !this.stampGhostEl.classList.contains('slamming')) {
        this.stampGhostEl.className = 'stamp-drag-ghost';
        this.stampGhostEl.dataset.armed = '';
      }
    });
  }

  updateStampUI() {
    const appBtn = document.getElementById('stamp-arm-approve');
    const denBtn = document.getElementById('stamp-arm-deny');
    if (appBtn) appBtn.classList.toggle('armed', this.armedStamp === 'APPROVE');
    if (denBtn) denBtn.classList.toggle('armed', this.armedStamp === 'DENY');
    this.surfaceEl.classList.toggle('stamp-armed-approve', this.armedStamp === 'APPROVE');
    this.surfaceEl.classList.toggle('stamp-armed-deny', this.armedStamp === 'DENY');
    if (!this.armedStamp && this.stampGhostEl && !this.stampGhostEl.classList.contains('slamming')) {
      this.stampGhostEl.className = 'stamp-drag-ghost';
      this.stampGhostEl.dataset.armed = '';
    }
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
    if (doc.type === 'diplomatic_pass') return this._buildDiplomaticPass(doc);
    if (doc.type === 'id_card') return this._buildIdCard(doc);
    if (doc.type === 'vaccine_cert') return this._buildVaccineCert(doc);
    if (doc.type === 'work_pass') return this._buildWorkPass(doc);
    if (doc.type === 'secret_note') return this._buildSecretNote(doc);
    if (doc.type === 'body_scan') return this._buildBodyScan(doc);
    if (doc.type === 'fingerprint_card') return this._buildFingerprintCard(doc);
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

    if (doc.type === 'body_scan' || doc.type === 'fingerprint_card') {
      // Position at the bottom-LEFT of the desk (always visible even when Rulebook is open on the right!)
      // so it physically prints UPWARD like a letter/slip from a printer slot!
      const offsetX = doc.type === 'fingerprint_card' ? 42 : 24;
      const left = Math.max(14, Math.min(w - cardW - 14, offsetX));
      const top = Math.max(12, h - cardH - 16);
      el.style.left = `${Math.round(left)}px`;
      el.style.top = `${Math.round(top)}px`;
      el.classList.add('printing-up');
      try {
        if (doc.type === 'body_scan') audio.scanPrinter();
        else audio.paperRustle();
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
    const slotW = 294; // Compact left-aligned columns so papers (incl. 1982 ID booklet) never hide behind Rulebook!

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

    // Remove previous stamp mark and draw fresh 1982 bordered ink seal
    el.querySelectorAll('.ink-stamp').forEach((s) => s.remove());
    const mark = document.createElement('div');
    mark.className = `ink-stamp ${stampType === 'APPROVE' ? 'approve' : 'deny'}`;
    const rules = this.cb.getRules ? this.cb.getRules() : null;
    const dateStr = rules?.todayDate ? formatDate(rules.todayDate) : '23.11.1982';
    const posting = getPostingForDay(rules?.day || 1);
    const stampTop = posting?.stampTop || t('stampMinistryTop');
    const stampFoot = posting?.stampFoot || t('stampBoothFoot');
    mark.innerHTML = `
      <div class="ink-stamp-top">${stampTop}</div>
      <div class="ink-stamp-word">${stampType === 'APPROVE' ? t('stampApprove') : t('stampDeny')}</div>
      <div class="ink-stamp-foot">${dateStr} • ${stampFoot}</div>
    `;
    const rot = -9 + Math.random() * 14;
    mark.style.setProperty('--stamp-rot', `${rot.toFixed(1)}deg`);

    const box = el.getBoundingClientRect();
    let slamClientX = box.left + box.width - 78;
    let slamClientY = box.top + box.height - 44;

    if (clickX !== null && clickY !== null) {
      const relX = Math.max(14, Math.min(box.width - 134, clickX - box.left - 62));
      const relY = Math.max(24, Math.min(box.height - 58, clickY - box.top - 24));
      mark.style.left = `${relX}px`;
      mark.style.top = `${relY}px`;
      slamClientX = box.left + relX + 62;
      slamClientY = box.top + relY + 24;
    } else {
      mark.style.right = '12px';
      mark.style.bottom = '14px';
    }

    this._playStampSlamAt(stampType, slamClientX, slamClientY);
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
    let grabOffsetX = 0;
    let grabOffsetY = 0;
    let overBooth = false;

    const boothPanel = document.querySelector('.booth-panel');
    const portraitWrap = document.getElementById('booth-portrait-wrap');

    const isOverBoothDrop = (cx, cy) => {
      if (doc.type !== 'passport') return false;
      const tr = this.cb.getTraveler ? this.cb.getTraveler() : null;
      if (!tr) return false;
      if (portraitWrap) {
        const pr = portraitWrap.getBoundingClientRect();
        if (cx >= pr.left - 24 && cx <= pr.right + 28 && cy >= pr.top - 24 && cy <= pr.bottom + 28) {
          return true;
        }
      }
      if (boothPanel) {
        const br = boothPanel.getBoundingClientRect();
        if (cx >= br.left && cx <= br.right + 14 && cy >= br.top && cy <= br.bottom) {
          return true;
        }
      }
      return false;
    };

    const setBoothDropState = (active) => {
      overBooth = active;
      if (!portraitWrap) return;
      portraitWrap.classList.toggle('booth-return-target', active);
      portraitWrap.classList.toggle('needs-stamp', active && !doc.stamp);
      if (active) {
        portraitWrap.dataset.dropLabel = doc.stamp ? t('boothDropReturn') : t('boothDropNeedStamp');
      } else {
        delete portraitWrap.dataset.dropLabel;
      }
    };

    const resetFloatingMode = () => {
      if (el.classList.contains('handing-over')) {
        el.classList.remove('handing-over');
        el.style.position = '';
        el.style.width = '';
      }
    };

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
      overBooth = false;
      startX = e.clientX;
      startY = e.clientY;
      origLeft = parseFloat(el.style.left) || 0;
      origTop = parseFloat(el.style.top) || 0;
      const rect = el.getBoundingClientRect();
      grabOffsetX = e.clientX - rect.left;
      grabOffsetY = e.clientY - rect.top;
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

      // Allow dragging the Passport smoothly out of the desk and straight over the citizen window to hand it back!
      const over = isOverBoothDrop(e.clientX, e.clientY);
      if (over) {
        setBoothDropState(true);
        if (!el.classList.contains('handing-over')) {
          el.style.width = `${el.offsetWidth}px`;
          el.style.position = 'fixed';
          el.classList.add('handing-over');
        }
        el.style.left = `${Math.round(e.clientX - grabOffsetX)}px`;
        el.style.top = `${Math.round(e.clientY - grabOffsetY)}px`;
        return;
      }

      if (overBooth) setBoothDropState(false);
      resetFloatingMode();

      const { w, h } = this.getUsableSurfaceSize();
      const maxX = Math.max(0, w - el.offsetWidth);
      const maxY = Math.max(0, h - el.offsetHeight);
      const nextX = Math.max(0, Math.min(maxX, origLeft + dx));
      const nextY = Math.max(0, Math.min(maxY, origTop + dy));
      el.style.left = `${nextX}px`;
      el.style.top = `${nextY}px`;
    });

    const endDrag = (e, cancelled = false) => {
      if (!dragging) return;
      dragging = false;
      const droppedOnCitizen = !cancelled && overBooth && doc.type === 'passport';
      setBoothDropState(false);
      resetFloatingMode();
      el.classList.remove('dragging');
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }

      if (droppedOnCitizen) {
        // Restore a neat desk position in case return is rejected (e.g. unstamped)
        el.style.left = `${Math.max(8, origLeft)}px`;
        el.style.top = `${Math.max(8, origTop)}px`;
        if (this.cb.onReturnByDrag) {
          this.cb.onReturnByDrag();
        }
        return;
      }

      if (moved) audio.paperRustle();
    };

    el.addEventListener('pointerup', (e) => endDrag(e, false));
    el.addEventListener('pointercancel', (e) => endDrag(e, true));
  }

  _renderSealStamp(seal, tone = 'permit') {
    const valid = !!seal?.valid;
    const isEagle = seal?.id === 'MOA_EAGLE' || seal?.id === 'FAKE_2';
    const isFakeZero = seal?.id === 'FAKE_3';
    const palette = {
      permit: { ink: '#215435', soft: 'rgba(33, 84, 53, 0.14)' },
      vaccine: { ink: '#7d2222', soft: 'rgba(125, 34, 34, 0.14)' },
      diplomatic: { ink: '#8a6216', soft: 'rgba(138, 98, 22, 0.16)' },
      work: { ink: '#5e4318', soft: 'rgba(94, 67, 24, 0.14)' }
    }[tone] || { ink: '#215435', soft: 'rgba(33, 84, 53, 0.14)' };

    // Subtle forged visual tells: broken outer ring, lopsided/wrong central emblem, or crooked stamp!
    const outerDash = valid ? 'none' : '8 2.6 4 2';
    const tilt = valid ? -6 : -13;
    let centerGlyph;
    if (valid && isEagle) {
      // Crisp symmetric Ministry Eagle crest
      centerGlyph = `
        <polygon points="32,19 36,24 44,23 39,28 42,33 35,31 32,37 29,31 22,33 25,28 20,23 28,24" fill="${palette.ink}" opacity="0.9"/>
        <circle cx="32" cy="24" r="1.4" fill="#f5efe0"/>
      `;
    } else if (valid) {
      // Crisp 5-point official Valgravia Star + wreath dots
      centerGlyph = `
        <polygon points="32,18 35,25 43,25 36.8,29.5 39,37 32,32.5 25,37 27.2,29.5 21,25 29,25" fill="${palette.ink}" opacity="0.9"/>
        <circle cx="32" cy="28" r="2.2" fill="#f5efe0"/>
      `;
    } else if (isEagle) {
      // Forged clumsy bird silhouette instead of official Eagle!
      centerGlyph = `
        <path d="M23 32 Q25 24 31 25 Q34 21 39 23 L42 24 L39 26 Q38 33 32 34 L25 35 Z" fill="none" stroke="${palette.ink}" stroke-width="2"/>
        <circle cx="36" cy="24" r="1.2" fill="${palette.ink}"/>
      `;
    } else if (isFakeZero) {
      // Forged hollow crooked star with off-center ring
      centerGlyph = `
        <polygon points="32,19 35,26 42,26 36,30 38,37 32,33 26,37 28,30 22,26 29,26" fill="none" stroke="${palette.ink}" stroke-width="1.8" transform="rotate(14 32 28)"/>
        <circle cx="32" cy="28" r="3.2" fill="none" stroke="${palette.ink}" stroke-width="1.4"/>
      `;
    } else {
      // Forged hollow crooked 5-point star
      centerGlyph = `
        <polygon points="32,19 35,25.5 42,26 36.5,30 38.5,36.5 32,32.5 25.5,36.5 27.5,30 22,26 29,25.5" fill="none" stroke="${palette.ink}" stroke-width="1.8" transform="rotate(-11 32 28)"/>
      `;
    }

    const topCode = valid ? 'M.O.A. • VALGRAVIA' : (isFakeZero ? 'M.0.A. • VALGRAVIA' : (isEagle ? 'MIN. ADMISSON' : 'M.O.A. • VALGRVAIA'));
    const botCode = valid ? '★ 1982 ★' : '☆ 1982 ☆';

    return `
      <div class="seal-stamp-wrap" style="--seal-ink:${palette.ink};--seal-soft:${palette.soft};--seal-rot:${tilt}deg;">
        <svg class="seal-stamp-svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="${palette.soft}" stroke="${palette.ink}" stroke-width="2.2" ${valid ? '' : `stroke-dasharray="${outerDash}"`}/>
          <circle cx="32" cy="32" r="25.2" fill="none" stroke="${palette.ink}" stroke-width="1" stroke-dasharray="2.2 2.2"/>
          <circle cx="32" cy="32" r="15.5" fill="none" stroke="${palette.ink}" stroke-width="1.1"/>
          ${centerGlyph}
          <text x="32" y="13.5" text-anchor="middle" font-size="5.2" font-weight="900" font-family="monospace" fill="${palette.ink}" letter-spacing="0.4">${topCode.slice(0, 14)}</text>
          <text x="32" y="54.2" text-anchor="middle" font-size="5.6" font-weight="900" font-family="monospace" fill="${palette.ink}" letter-spacing="0.8">${botCode}</text>
        </svg>
        <div class="seal-stamp-meta">
          <div class="seal-stamp-title">${seal.label}</div>
          <div class="seal-stamp-sub">${valid ? 'REG. 82/MOA • AUTH' : 'REG. 82/MOA'}</div>
        </div>
      </div>
    `;
  }

  _buildPassport(doc) {
    const nation = getNationById(doc.nationId);
    const el = document.createElement('div');
    el.className = `doc-card doc-passport ${doc.isFakeHandDrawn ? 'fake-crayon' : ''}`;
    el.style.setProperty('--nat-color', nation.color);
    el.style.setProperty('--nat-accent', nation.accent);

    // Authentic 1982 Machine-Readable Zone (MRZ) strip along bottom edge of passport
    const mrzName = (doc.name || 'TRAVELER')
      .toUpperCase()
      .replace(/[^A-Z,]/g, '')
      .replace(/,/g, '<<');
    const mrzLine = `P<${(nation.code || 'VLG').slice(0, 3)}${mrzName}<<<<<<<<<<<<<<<<<<`.slice(0, 32);

    el.innerHTML = `
      <div class="doc-header passport-header">
        <span class="doc-emblem">${nation.emblem}</span>
        <div class="doc-head-text">
          <div class="doc-type-label">${doc.isFakeHandDrawn ? t('docFakePassport') : t('docPassport')}</div>
          <div class="doc-nation-title" data-field="nation">${nation.name.toUpperCase()}</div>
        </div>
        <span class="passport-code-chip">${nation.code || 'VLG'}</span>
      </div>
      <div class="passport-body">
        <div class="passport-photo-wrap" data-field="photo">
          <canvas class="passport-photo-canvas" width="36" height="40"></canvas>
          <div class="passport-photo-emboss" aria-hidden="true">${nation.code || '82'}</div>
        </div>
        <div class="passport-fields">
          <div class="field-row" data-field="name">
            <span class="f-lbl">${t('lblName')}</span>
            <span class="f-val f-strong doc-typed-line">${doc.name}</span>
          </div>
          <div class="field-grid-2">
            <div class="field-row" data-field="dob">
              <span class="f-lbl">${t('lblDob')}</span>
              <span class="f-val doc-typed-line">${doc.dob}</span>
            </div>
            <div class="field-row" data-field="sex">
              <span class="f-lbl">${t('lblSex')}</span>
              <span class="f-val doc-typed-line">${doc.sex}</span>
            </div>
          </div>
          <div class="field-row" data-field="city">
            <span class="f-lbl">${t('lblIssuingCity')}</span>
            <span class="f-val doc-typed-line">${doc.issuingCity}</span>
          </div>
          <div class="field-row" data-field="expiry">
            <span class="f-lbl">${t('lblExpiry')}</span>
            <span class="f-val doc-typed-line">${doc.expiryStr}</span>
          </div>
        </div>
      </div>
      <div class="passport-footer" data-field="no">
        <div class="passport-footer-top">
          <span class="f-lbl">${t('lblPassportNo')}</span>
          <span class="f-mono">${doc.passportNo}</span>
        </div>
        <div class="passport-mrz" aria-hidden="true">${mrzLine}</div>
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
        <span class="doc-ministry-tag">MOD. PE-82 • M.O.A.</span>
      </div>
      <div class="doc-body-pad">
        <div class="field-row" data-field="name">
          <span class="f-lbl">${t('lblName')}</span>
          <span class="f-val f-strong doc-typed-line">${doc.name}</span>
        </div>
        <div class="field-row" data-field="no">
          <span class="f-lbl">${t('lblPassportNo')}</span>
          <span class="f-mono doc-typed-line">${doc.passportNo}</span>
        </div>
        <div class="field-grid-2">
          <div class="field-row" data-field="purpose">
            <span class="f-lbl">${t('lblPurpose')}</span>
            <span class="f-val doc-typed-line">${t(`purpose_${doc.purpose}`)}</span>
          </div>
          <div class="field-row" data-field="duration">
            <span class="f-lbl">${t('lblDuration')}</span>
            <span class="f-val doc-typed-line">${durLabel}</span>
          </div>
        </div>
        <div class="field-row" data-field="expiry">
          <span class="f-lbl">${t('lblEnterBy')}</span>
          <span class="f-val doc-typed-line">${doc.enterByStr}</span>
        </div>
        <div class="doc-seal-box ${doc.seal.valid ? 'seal-ok' : 'seal-bad'}" data-field="seal">
          ${this._renderSealStamp(doc.seal, 'permit')}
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
    this.registerInspectable(el.querySelector('[data-field="duration"]'), {
      kind: 'permit_duration',
      value: durLabel,
      label: `${t('docEntryPermit')}: ${durLabel}`,
      meta: { durationIdx: doc.durationIdx }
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

    // Deterministic 1982 archival booklet serial number & handwritten signature
    const rawKey = `${doc.name || ''}${doc.dob || ''}${doc.district || ''}`;
    let hash = 1982;
    for (let i = 0; i < rawKey.length; i++) {
      hash = ((hash * 31) + rawKey.charCodeAt(i)) % 99999;
    }
    const serial = `CI-82/${String(10000 + hash).slice(-5)}`;
    const parts = (doc.name || '').split(',').map((s) => s.trim());
    const sigText = parts.length >= 2 ? `${parts[1].charAt(0)}. ${parts[0]}` : (doc.name || '---');

    el.innerHTML = `
      <div class="idcard-booklet">
        <div class="idcard-page idcard-page-left">
          <div class="idcard-crest-bar">
            <span class="idcard-eagle">🦅</span>
            <div>
              <div class="idcard-republic">${t('idCardRepublic')}</div>
              <div class="idcard-form-code">${t('idCardMinistry')}</div>
            </div>
          </div>
          <div class="idcard-photo-frame">
            <span class="idcard-staple top-l" aria-hidden="true"></span>
            <span class="idcard-staple top-r" aria-hidden="true"></span>
            <canvas class="idcard-photo-canvas" width="72" height="80"></canvas>
            <div class="idcard-photo-seal" aria-hidden="true">★ 82 ★</div>
          </div>
          <div class="idcard-sig-block">
            <div class="idcard-sig-hand">${sigText}</div>
            <div class="idcard-sig-lbl">${t('idCardSignature')}</div>
          </div>
          <div class="idcard-serial">${serial}</div>
        </div>
        <div class="idcard-crease" aria-hidden="true"></div>
        <div class="idcard-page idcard-page-right">
          <div class="idcard-title-strip">
            <div class="idcard-title-main">${t('idCardPersonal')}</div>
            <div class="idcard-district-val">${t('lblDistrict')}: ${doc.district}</div>
          </div>
          <div class="idcard-fields">
            <div class="idcard-field">
              <span class="f-lbl">${t('lblName')}</span>
              <span class="f-val f-strong idcard-typed">${doc.name}</span>
            </div>
            <div class="idcard-field-row2">
              <div class="idcard-field">
                <span class="f-lbl">${t('lblDob')}</span>
                <span class="f-val idcard-typed">${doc.dob}</span>
              </div>
              <div class="idcard-field" data-field="sex">
                <span class="f-lbl">${t('lblSex')}</span>
                <span class="f-val f-strong idcard-typed">${doc.sex}</span>
              </div>
            </div>
            <div class="idcard-field-row2">
              <div class="idcard-field" data-field="height">
                <span class="f-lbl">${t('lblHeight')}</span>
                <span class="f-val f-strong idcard-typed">${doc.height} cm</span>
              </div>
              <div class="idcard-field" data-field="weight">
                <span class="f-lbl">${t('lblWeight')}</span>
                <span class="f-val f-strong idcard-typed">${doc.weight} kg</span>
              </div>
            </div>
          </div>
          <div class="idcard-round-stamp" aria-hidden="true">
            <span>${t('idCardTownStamp')}</span>
          </div>
        </div>
      </div>
    `;

    const traveler = this.cb.getTraveler ? this.cb.getTraveler() : null;
    const photoCanvas = el.querySelector('.idcard-photo-canvas');
    if (photoCanvas && (doc.face || traveler?.trueFace)) {
      renderPortrait(photoCanvas, doc.face || traveler.trueFace, { mode: 'photo' });
    }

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
        <span class="doc-ministry-tag">SAN-82</span>
      </div>
      <div class="doc-body-pad">
        <div class="field-row">
          <span class="f-lbl">${t('lblName')}</span>
          <span class="f-val f-strong doc-typed-line">${doc.name}</span>
        </div>
        <div class="field-row" data-field="vaccines">
          <span class="f-lbl">${t('lblVaccines')}</span>
          <div class="vax-list">
            ${doc.vaccines.map((v) => `<span class="vax-pill">✓ ${v}</span>`).join('')}
          </div>
        </div>
        <div class="doc-seal-box ${doc.seal.valid ? 'seal-ok' : 'seal-bad'}" data-field="seal">
          ${this._renderSealStamp(doc.seal, 'vaccine')}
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
        <span class="doc-ministry-tag">MOD. L-82</span>
      </div>
      <div class="doc-body-pad">
        <div class="field-row">
          <span class="f-lbl">${t('lblName')}</span>
          <span class="f-val f-strong doc-typed-line">${doc.name}</span>
        </div>
        <div class="field-row">
          <span class="f-lbl">${t('lblEmployer')}</span>
          <span class="f-val doc-typed-line">${doc.employer}</span>
        </div>
        <div class="field-row">
          <span class="f-lbl">${t('lblField')}</span>
          <span class="f-val doc-typed-line">${lang === 'it' ? doc.fieldIt : doc.fieldEn}</span>
        </div>
        <div class="field-row" data-field="expiry">
          <span class="f-lbl">${t('lblValidUntil')}</span>
          <span class="f-val doc-typed-line">${doc.validUntilStr}</span>
        </div>
        <div class="work-stamp-corner" aria-hidden="true">MIN. LAVORO • 1982</div>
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

  _renderFingerprintSvg(pattern, seed) {
    // 3 distinct forensic ridge topologies: 0=Whorl, 1=Loop, 2=Arch (visibly unmistakable on mismatch!)
    const pat = Math.abs(pattern) % 3;
    const tilt = ((seed % 7) - 3) * 2.2;
    if (pat === 0) {
      // Concentric Whorl
      return `<svg class="fp-svg" viewBox="0 0 60 72" aria-hidden="true">
        <g fill="none" stroke="#1b1c20" stroke-width="1.6" stroke-linecap="round" transform="rotate(${tilt} 30 36)">
          <ellipse cx="30" cy="36" rx="4" ry="6"/>
          <ellipse cx="30" cy="36" rx="8.5" ry="12"/>
          <ellipse cx="30" cy="36" rx="13" ry="18.5"/>
          <path d="M12 36 C12 18 20 11 30 11 C40 11 48 18 48 36 C48 53 40 61 30 61 C20 61 12 53 12 36"/>
          <path d="M8 42 C8 14 18 6 30 6 C42 6 52 14 52 42 C52 57 43 66 30 66"/>
          <path d="M16 64 C23 68 37 68 44 64"/>
        </g>
      </svg>`;
    }
    if (pat === 1) {
      // Slanted Ulnar Loop
      return `<svg class="fp-svg" viewBox="0 0 60 72" aria-hidden="true">
        <g fill="none" stroke="#1b1c20" stroke-width="1.6" stroke-linecap="round" transform="rotate(${tilt} 30 36)">
          <path d="M14 60 L26 28 C28 22 35 23 34 30 L24 62"/>
          <path d="M9 56 L22 22 C26 14 40 16 39 28 L29 63"/>
          <path d="M7 46 L18 18 C24 8 45 11 44 27 L35 64"/>
          <path d="M8 32 C14 10 30 4 42 10 C50 15 51 28 45 48 L41 64"/>
          <path d="M12 20 C20 5 38 4 48 14 C54 22 53 38 48 58"/>
          <path d="M18 66 C28 62 38 64 49 66"/>
        </g>
      </svg>`;
    }
    // Tented Arch
    return `<svg class="fp-svg" viewBox="0 0 60 72" aria-hidden="true">
      <g fill="none" stroke="#1b1c20" stroke-width="1.6" stroke-linecap="round" transform="rotate(${tilt} 30 36)">
        <path d="M6 26 Q30 4 54 26"/>
        <path d="M6 34 Q30 11 54 34"/>
        <path d="M6 42 Q30 19 54 42"/>
        <path d="M6 50 Q30 28 54 50"/>
        <path d="M8 57 Q30 38 52 57"/>
        <path d="M10 64 Q30 48 50 64"/>
        <line x1="30" y1="30" x2="30" y2="54"/>
      </g>
    </svg>`;
  }

  _buildFingerprintCard(doc) {
    const el = document.createElement('div');
    el.className = 'doc-card doc-fingerprint';
    const liveSvg = this._renderFingerprintSvg(doc.livePattern, doc.liveSeed || 11);
    const fileSvg = this._renderFingerprintSvg(doc.filePattern, doc.fileSeed || 11);
    const statusText = doc.matched ? t('fpMatch') : t('fpMismatch');
    const codeText = doc.matched ? t('fpArchiveOk') : t('fpArchiveAlert');

    el.innerHTML = `
      <div class="doc-header fp-header">
        <span>🔍 ${t('docFingerprint')}</span>
        <span class="doc-ministry-tag">MOD. FP-82</span>
      </div>
      <div class="doc-body-pad fp-body">
        <div class="field-row">
          <span class="f-lbl">${t('lblName')}</span>
          <span class="f-val f-strong">${doc.name}</span>
        </div>
        <div class="fp-compare-grid">
          <div class="fp-box">
            <div class="fp-box-lbl">${t('fpLivePrint')}</div>
            ${liveSvg}
          </div>
          <div class="fp-box">
            <div class="fp-box-lbl">${t('fpArchivePrint')}</div>
            ${fileSvg}
          </div>
        </div>
        <div class="fp-verdict-row ${doc.matched ? 'fp-ok' : 'fp-bad'}" data-field="fp_result">
          <span class="fp-verdict-main">${statusText}</span>
          <span class="fp-verdict-sub">${codeText}</span>
        </div>
      </div>
    `;

    this.registerInspectable(el.querySelector('[data-field="fp_result"]'), {
      kind: 'fp_result',
      value: doc.matched ? 'match' : 'mismatch',
      label: `${t('docFingerprint')}: ${statusText}`,
      meta: { matched: doc.matched }
    });

    return el;
  }

  _buildDiplomaticPass(doc) {
    const nation = getNationById(doc.nationId);
    const el = document.createElement('div');
    el.className = 'doc-card doc-diplomatic';
    el.innerHTML = `
      <div class="doc-header diplo-header">
        <span>⚜ ${t('docDiplomatic')}</span>
        <span class="doc-ministry-tag">${nation.code}</span>
      </div>
      <div class="doc-body-pad">
        <div class="diplo-note">${t('diploExemptNote')}</div>
        <div class="field-row" data-field="name">
          <span class="f-lbl">${t('lblName')}</span>
          <span class="f-val f-strong doc-typed-line">${doc.name}</span>
        </div>
        <div class="field-row" data-field="no">
          <span class="f-lbl">${t('lblPassportNo')}</span>
          <span class="f-mono doc-typed-line">${doc.passportNo}</span>
        </div>
        <div class="doc-seal-box ${doc.seal.valid ? 'seal-ok' : 'seal-bad'}" data-field="seal">
          ${this._renderSealStamp(doc.seal, 'diplomatic')}
        </div>
      </div>
    `;

    this.registerInspectable(el.querySelector('[data-field="name"]'), {
      kind: 'permit_name',
      value: doc.name,
      label: `${t('docDiplomatic')}: ${doc.name}`
    });
    this.registerInspectable(el.querySelector('[data-field="no"]'), {
      kind: 'permit_no',
      value: doc.passportNo,
      label: `${t('docDiplomatic')}: ${doc.passportNo}`
    });
    this.registerInspectable(el.querySelector('[data-field="seal"]'), {
      kind: 'doc_seal',
      value: doc.seal.id,
      label: `${t('docDiplomatic')}: ${doc.seal.label}`,
      meta: { seal: doc.seal }
    });

    return el;
  }
}
