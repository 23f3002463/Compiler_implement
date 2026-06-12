/* ============================================================
   APP.JS - Main controller for Split Pane UI
   ============================================================ */

'use strict';

const PHASES = ['lexical', 'syntax', 'semantic', 'intermediate', 'optimization', 'codegen'];
let result = null;
let activePhase = 'lexical';

// ── LINE NUMBERS ──────────────────────────────
function syncLineNums() {
    const ta = document.getElementById('source-code');
    const ln = document.getElementById('line-nums');
    const cnt = ta.value.split('\n').length;
    ln.innerHTML = Array.from({ length: cnt }, (_, i) => `<span>${i + 1}</span>`).join('');
    ln.scrollTop = ta.scrollTop;
}

// ── COMPILE ───────────────────────────────────
function runCompile() {
    const src = (document.getElementById('source-code').value || '').trim();
    if (!src) return;

    const btn = document.getElementById('btn-compile');
    btn.disabled = true;
    btn.classList.add('loading');
    btn.textContent = 'Running...';

    // Let the browser paint, then compile
    setTimeout(() => {
        try {
            result = compile(src);
        } catch (e) {
            console.error('Compile error:', e);
            result = null;
        }
        btn.disabled = false;
        btn.classList.remove('loading');
        btn.textContent = 'Run Visualization  ▶';

        if (result) {
            switchPhase(activePhase);
        }
    }, 80);
}

// ── SWITCH PHASE ──────────────────────────────
function switchPhase(phaseStr) {
    if (!result) return;
    activePhase = phaseStr;

    // Update tabs visual state
    PHASES.forEach(p => {
        const el = document.getElementById(`ptab-${p}`);
        if (el) el.classList.toggle('active', p === phaseStr);
    });

    // Phase status footer
    document.getElementById('phase-status-text').textContent = `Phase ${PHASES.indexOf(phaseStr) + 1} of 6`;

    const out = document.getElementById('phase-output');
    const { tokens, ast, semanticResult, tacCode, optResult, codegenResult, lexerErrors, parserErrors } = result;

    switch (phaseStr) {
        case 'lexical': out.innerHTML = renderLexical(tokens, lexerErrors); break;
        case 'syntax': out.innerHTML = renderSyntax(ast, parserErrors);
            setTimeout(fixHorizontalBars, 10); break;
        case 'semantic': out.innerHTML = renderSemantic(ast, semanticResult, parserErrors);
            setTimeout(fixHorizontalBars, 10); break;
        case 'intermediate': out.innerHTML = renderICG(tacCode); break;
        case 'optimization': out.innerHTML = renderOptimization(optResult); break;
        case 'codegen': out.innerHTML = renderCodegen(codegenResult); break;
    }
}

// Nav Buttons
function navPhase(dir) {
    const idx = PHASES.indexOf(activePhase);
    const newIdx = idx + dir;
    if (newIdx >= 0 && newIdx < PHASES.length) {
        switchPhase(PHASES[newIdx]);
    }
}

// ── INIT ──────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    const ta = document.getElementById('source-code');
    const compBtn = document.getElementById('btn-compile');

    syncLineNums();

    ta.addEventListener('input', syncLineNums);
    ta.addEventListener('scroll', () => {
        document.getElementById('line-nums').scrollTop = ta.scrollTop;
    });

    // Tab key indent
    ta.addEventListener('keydown', e => {
        if (e.key === 'Tab') {
            e.preventDefault();
            const s = ta.selectionStart, en = ta.selectionEnd;
            ta.value = ta.value.substring(0, s) + '    ' + ta.value.substring(en);
            ta.selectionStart = ta.selectionEnd = s + 4;
            syncLineNums();
        }
        // Ctrl+Enter compile
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            runCompile();
        }
    });

    compBtn.addEventListener('click', runCompile);

    PHASES.forEach(phase => {
        document.getElementById(`ptab-${phase}`)?.addEventListener('click', () => {
            if (result) switchPhase(phase);
        });
    });

    document.getElementById('btn-prev')?.addEventListener('click', () => navPhase(-1));
    document.getElementById('btn-next')?.addEventListener('click', () => navPhase(1));

    // Auto-compile
    setTimeout(runCompile, 400);
});
