/* ============================================================
   VISUALIZER - Generates HTML for the redesigned UI
   ============================================================ */

'use strict';

function esc(s) {
    if (s == null) return '';
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* ── 01 LEXICAL ── */
function renderLexical(tokens, errs) {
    const real = tokens.filter(t => t.type !== 'EOF');

    const tiles = real.map(t => `
    <div class="token-capsule">
      <div class="cap-lexeme">${esc(t.value)}</div>
      <div class="cap-type">${esc(t.tokenType || t.type)}</div>
    </div>
  `).join('');

    return `
    <h2 class="phase-title">01 Lexical Analysis</h2>
    <p class="phase-desc">Scanning source for tokens. Whitespaces and comments are removed.</p>
    
    <div class="token-modular-board">
      ${tiles}
    </div>
  `;
}

/* ── TREE BUILDER (Syntax & Semantic) ── */
function buildTreeHTML(node, semanticSymTable = null, activeScopes = [], depth = 0, maxDepth = 10) {
    if (!node || depth > maxDepth) return '';
    const isErr = node.type === 'Error';
    const label = esc(node.value || node.type);
    const typeL = esc(node.type);

    let annotatedHtml = '';
    let isAnnotated = false;

    if (semanticSymTable && (node.type === 'Identifier' || node.type === 'Declaration' || node.type === 'Assignment')) {
        const varName = node.type === 'Identifier' ? node.value :
            (node.type === 'Declaration' ? node.children.find(c => c.type === 'Identifier')?.value :
                (node.type === 'Assignment' ? node.children[0]?.value : null));
        if (varName) {
            const sym = semanticSymTable.find(s => s.name === varName);
            isAnnotated = true;
            if (sym) {
                annotatedHtml = `<div class="t-anno-badge">${sym.type}</div>`;
            } else {
                annotatedHtml = `<div class="t-anno-err">Undeclared</div>`;
            }
        }
    } else if (semanticSymTable && ['Literal', 'BinaryOp'].includes(node.type)) {
        isAnnotated = true;
        let inf = 'unknown';
        if (node.type === 'Literal') inf = /\\./.test(node.value) ? 'float' : 'int';
        if (node.type === 'BinaryOp') inf = ['==', '!=', '<', '>', '<=', '>=', '&&', '||'].includes(node.value) ? 'bool' : 'int/float';
        annotatedHtml = `<div class="t-anno-badge">${inf}</div>`;
    }

    const children = (node.children || []).filter(Boolean);

    let html = `<div class="t-node">`;
    html += `<div class="t-box ${isAnnotated ? 'annotated' : ''}">
    <div class="t-box-type">${typeL}</div>
    <div class="t-box-val">${label}</div>
    ${annotatedHtml}
  </div>`;

    if (children.length > 0) {
        html += `<div class="t-children">`;
        html += `<div class="t-hbar" style="display:none"></div>`;
        children.forEach(child => {
            html += `<div class="t-col">
        ${buildTreeHTML(child, semanticSymTable, activeScopes, depth + 1, maxDepth)}
      </div>`;
        });
        html += `</div>`;
    }

    html += `</div>`;
    return html;
}

function fixHorizontalBars() {
    document.querySelectorAll('.t-children').forEach(row => {
        const cols = Array.from(row.querySelectorAll(':scope > .t-col'));
        if (cols.length < 2) return;
        const bar = row.querySelector('.t-hbar');
        if (!bar) return;
        const rowRect = row.getBoundingClientRect();
        const firstCol = cols[0].getBoundingClientRect();
        const lastCol = cols[cols.length - 1].getBoundingClientRect();
        const left = firstCol.left + firstCol.width / 2 - rowRect.left;
        const right = lastCol.left + lastCol.width / 2 - rowRect.left;
        bar.style.display = 'block';
        bar.style.left = left + 'px';
        bar.style.width = (right - left) + 'px';
    });
}

/* ── 02 SYNTAX ── */
function renderSyntax(ast, errs) {
    const treeHTML = buildTreeHTML(ast, null);

    return `
    <h2 class="phase-title">02 Syntax Analysis</h2>
    <p class="phase-desc">The parser checks the token stream against the grammar and builds an Abstract Syntax Tree (AST).</p>
    
    <div class="tree-container">
      <div class="tree-root">
        ${treeHTML}
      </div>
    </div>
  `;
}

/* ── 03 SEMANTIC (IMAGE 1 STYLE) ── */
function renderSemantic(ast, semanticResult, parserErrors) {
    const { symbolTable, errors: se, warnings: sw } = semanticResult;
    const treeHTML = buildTreeHTML(ast, symbolTable);

    let errHtml = '';
    if (se.length > 0) {
        errHtml = `<div class="tb-error-box">${se.map(e => esc(e)).join('<br>')}</div>`;
    }

    return `
    <h2 class="phase-title">03 Semantic Analysis</h2>
    <p class="phase-desc">Validates variable declarations, scopes, and performs type checking on the AST nodes.</p>
    
    <div class="tree-container">
      <div class="tree-root">
        ${treeHTML}
      </div>
    </div>
    
    <div class="sem-info-grid">
      <div class="info-card">
         <div class="card-label">WHAT HAPPENS</div>
         <div class="card-content">
           <ul>
             <li>Scope resolution verifies declarations.</li>
             <li>Type checking ensures valid operations.</li>
             <li>Produces annotated tree.</li>
           </ul>
         </div>
      </div>
      <div class="info-card">
         <div class="card-label">INPUT</div>
         <div class="card-content">Syntax Tree with symbol information</div>
      </div>
      <div class="info-card">
         <div class="card-label">OUTPUT</div>
         <div class="card-content">Annotated Semantic Tree with types and validated types.</div>
      </div>
    </div>
    ${se.length > 0 ? errHtml : ''}
  `;
}

/* ── 04 IR GEN ── */
function renderICG(tacCode) {
    const lines = tacCode.map(l => esc(l)).join('\\n');
    return `
    <h2 class="phase-title">04 Intermediate Code</h2>
    <p class="phase-desc">Translating the AST to machine-independent Three-Address Code.</p>
    
    <div class="doc-panel">
       <div class="doc-heading">THREE-ADDRESS CODE</div>
       <div class="code-terminal">${lines || 'No IR generated.'}</div>
    </div>
  `;
}

/* ── 05 OPTIMIZATION ── */
function renderOptimization(optResult) {
    const { original, optimized, optimizations } = optResult;
    const optLines = optimized.map(l => esc(l)).join('\n');
    return `
    <h2 class="phase-title">05 Code Optimization</h2>
    <p class="phase-desc">Applying techniques like Constant Folding and Dead Code Elimination.</p>
    
    <div class="opt-split">
      <div class="doc-panel">
         <div class="doc-heading">OPTIMIZED IR</div>
         <div class="code-terminal">${optLines || 'None'}</div>
      </div>
      <div class="opt-desc-card">
         <div class="card-label">APPLIED OPTIMIZATIONS</div>
         <ul>
           ${optimizations.map(o => `<li><strong>${esc(o.type)}:</strong> ${esc(o.desc)}</li>`).join('') || '<li>No optimizations performed.</li>'}
         </ul>
      </div>
    </div>
  `;
}

/* ── 06 CODEGEN ── */
function renderCodegen(codegenResult) {
    const { assembly } = codegenResult;
    const lines = assembly.map(l => {
        if (typeof l === 'string') return esc(l);
        return esc(`${l.op} ${l.args || ''} ${l.comment ? '; ' + l.comment : ''}`);
    }).join('\n');

    return `
    <h2 class="phase-title">06 Target Code Generation</h2>
    <p class="phase-desc">Emitting pseudo-assembly code mapping IR instructions to CPU registers.</p>
    
    <div class="doc-panel">
       <div class="doc-heading">x86-LIKE ASSEMBLY</div>
       <div class="code-terminal">${lines || 'No assembly generated.'}</div>
    </div>
  `;
}
