// ======================================================
// COMPILER ENGINE — All 6 phases of compilation
// ======================================================

// ===== PHASE 1: LEXICAL ANALYSIS =====
const TOKEN_TYPES = {
  // Keywords
  INT: 'keyword', FLOAT_KW: 'keyword', CHAR_KW: 'keyword',
  IF: 'keyword', ELSE: 'keyword', WHILE: 'keyword',
  FOR: 'keyword', RETURN: 'keyword', VOID: 'keyword',
  BOOL: 'keyword', TRUE: 'keyword', FALSE: 'keyword',
  BREAK: 'keyword', CONTINUE: 'keyword',
  // Types
  TYPE: 'type',
  // Literals
  INTEGER: 'integer', FLOAT: 'float', STRING: 'string', CHAR: 'char',
  // Identifiers
  IDENTIFIER: 'identifier',
  // Operators
  PLUS: 'plus', MINUS: 'minus', MULTIPLY: 'multiply', DIVIDE: 'divide', MODULO: 'modulo',
  ASSIGN: 'assign',
  EQUALS: 'equals', NOT_EQUALS: 'not_equals',
  LESS_THAN: 'less_than', GREATER_THAN: 'greater_than',
  LESS_EQUAL: 'less_equal', GREATER_EQUAL: 'greater_equal',
  AND: 'and', OR: 'or', NOT: 'not',
  // Punctuation
  LPAREN: 'lparen', RPAREN: 'rparen',
  LBRACE: 'lbrace', RBRACE: 'rbrace',
  LBRACKET: 'lbracket', RBRACKET: 'rbracket',
  SEMICOLON: 'semicolon', COMMA: 'comma',
  // Special
  EOF: 'eof',
};

const KEYWORDS = {
  'int': 'INT', 'float': 'FLOAT_KW', 'char': 'CHAR_KW', 'bool': 'BOOL',
  'if': 'IF', 'else': 'ELSE', 'while': 'WHILE', 'for': 'FOR',
  'return': 'RETURN', 'void': 'VOID', 'true': 'TRUE', 'false': 'FALSE',
  'break': 'BREAK', 'continue': 'CONTINUE',
};

class Token {
  constructor(type, value, tokenTypeName, line, col) {
    this.type = type;           // e.g. 'INT'
    this.value = value;         // lexeme
    this.tokenType = tokenTypeName; // display category
    this.line = line;
    this.col = col;
  }
}

class Lexer {
  constructor(source) {
    this.source = source;
    this.pos = 0;
    this.line = 1;
    this.col = 1;
    this.tokens = [];
    this.errors = [];
  }

  peek(offset = 0) { return this.source[this.pos + offset] || ''; }
  advance() {
    const ch = this.source[this.pos++];
    if (ch === '\n') { this.line++; this.col = 1; } else { this.col++; }
    return ch;
  }

  skipWhitespace() {
    while (this.pos < this.source.length && /\s/.test(this.peek())) this.advance();
  }

  skipLineComment() {
    while (this.pos < this.source.length && this.peek() !== '\n') this.advance();
  }

  skipBlockComment() {
    while (this.pos < this.source.length) {
      if (this.peek() === '*' && this.peek(1) === '/') { this.advance(); this.advance(); return; }
      this.advance();
    }
  }

  readNumber() {
    let num = '';
    let isFloat = false;
    while (this.pos < this.source.length && /[0-9]/.test(this.peek())) num += this.advance();
    if (this.peek() === '.' && /[0-9]/.test(this.peek(1))) {
      isFloat = true;
      num += this.advance();
      while (/[0-9]/.test(this.peek())) num += this.advance();
    }
    return { value: num, isFloat };
  }

  readString() {
    let str = '"';
    this.advance(); // skip opening quote
    while (this.pos < this.source.length && this.peek() !== '"') {
      if (this.peek() === '\\') { str += this.advance(); }
      str += this.advance();
    }
    if (this.pos < this.source.length) { str += this.advance(); } // closing quote
    return str;
  }

  readChar() {
    let ch = "'";
    this.advance();
    while (this.pos < this.source.length && this.peek() !== "'") ch += this.advance();
    if (this.pos < this.source.length) { ch += this.advance(); }
    return ch;
  }

  readIdent() {
    let id = '';
    while (this.pos < this.source.length && /[a-zA-Z0-9_]/.test(this.peek())) id += this.advance();
    return id;
  }

  tokenize() {
    while (this.pos < this.source.length) {
      this.skipWhitespace();
      if (this.pos >= this.source.length) break;

      const line = this.line, col = this.col;
      const ch = this.peek();

      // Comments
      if (ch === '/' && this.peek(1) === '/') { this.advance(); this.advance(); this.skipLineComment(); continue; }
      if (ch === '/' && this.peek(1) === '*') { this.advance(); this.advance(); this.skipBlockComment(); continue; }

      // Numbers
      if (/[0-9]/.test(ch)) {
        const { value, isFloat } = this.readNumber();
        const type = isFloat ? 'FLOAT' : 'INTEGER';
        this.tokens.push(new Token(type, value, isFloat ? TOKEN_TYPES.FLOAT : TOKEN_TYPES.INTEGER, line, col));
        continue;
      }

      // String literals
      if (ch === '"') {
        const str = this.readString();
        this.tokens.push(new Token('STRING', str, TOKEN_TYPES.STRING, line, col));
        continue;
      }

      // Char literals
      if (ch === "'") {
        const c = this.readChar();
        this.tokens.push(new Token('CHAR', c, TOKEN_TYPES.CHAR, line, col));
        continue;
      }

      // Identifiers & keywords
      if (/[a-zA-Z_]/.test(ch)) {
        const id = this.readIdent();
        const kwType = KEYWORDS[id];
        if (kwType) {
          const dispType = ['INT','FLOAT_KW','CHAR_KW','BOOL','VOID'].includes(kwType) ? TOKEN_TYPES.TYPE : TOKEN_TYPES.INT;
          this.tokens.push(new Token(kwType, id, kwType === 'INT' || kwType === 'FLOAT_KW' || kwType === 'CHAR_KW' || kwType === 'BOOL' || kwType === 'VOID' ? 'type' : 'keyword', line, col));
        } else {
          this.tokens.push(new Token('IDENTIFIER', id, TOKEN_TYPES.IDENTIFIER, line, col));
        }
        continue;
      }

      // Multi-char operators
      this.advance();
      if (ch === '=' && this.peek() === '=') { this.advance(); this.tokens.push(new Token('EQUALS', '==', 'equals', line, col)); continue; }
      if (ch === '!' && this.peek() === '=') { this.advance(); this.tokens.push(new Token('NOT_EQUALS', '!=', 'not_equals', line, col)); continue; }
      if (ch === '<' && this.peek() === '=') { this.advance(); this.tokens.push(new Token('LESS_EQUAL', '<=', 'less_equal', line, col)); continue; }
      if (ch === '>' && this.peek() === '=') { this.advance(); this.tokens.push(new Token('GREATER_EQUAL', '>=', 'greater_equal', line, col)); continue; }
      if (ch === '&' && this.peek() === '&') { this.advance(); this.tokens.push(new Token('AND', '&&', 'and', line, col)); continue; }
      if (ch === '|' && this.peek() === '|') { this.advance(); this.tokens.push(new Token('OR', '||', 'or', line, col)); continue; }

      // Single char
      const singleMap = {
        '+': ['PLUS', 'plus'], '-': ['MINUS', 'minus'], '*': ['MULTIPLY', 'multiply'],
        '/': ['DIVIDE', 'divide'], '%': ['MODULO', 'modulo'],
        '=': ['ASSIGN', 'assign'], '<': ['LESS_THAN', 'less_than'], '>': ['GREATER_THAN', 'greater_than'],
        '!': ['NOT', 'not'],
        '(': ['LPAREN', 'lparen'], ')': ['RPAREN', 'rparen'],
        '{': ['LBRACE', 'lbrace'], '}': ['RBRACE', 'rbrace'],
        '[': ['LBRACKET', 'lbracket'], ']': ['RBRACKET', 'rbracket'],
        ';': ['SEMICOLON', 'semicolon'], ',': ['COMMA', 'comma'],
      };
      if (singleMap[ch]) {
        const [type, display] = singleMap[ch];
        this.tokens.push(new Token(type, ch, display, line, col));
      } else {
        this.errors.push({ msg: `Unknown character '${ch}'`, line, col });
      }
    }
    this.tokens.push(new Token('EOF', 'EOF', 'eof', this.line, this.col));
    return this.tokens;
  }
}

// ===== PHASE 2: SYNTAX ANALYSIS (PARSER) =====
class ASTNode {
  constructor(type, value = null, children = []) {
    this.type = type;
    this.value = value;
    this.children = children;
  }
}

class Parser {
  constructor(tokens) {
    this.tokens = tokens.filter(t => t.type !== 'EOF' ? true : true);
    this.pos = 0;
    this.errors = [];
  }

  peek(offset = 0) { return this.tokens[this.pos + offset] || { type: 'EOF', value: 'EOF' }; }
  consume() { return this.tokens[this.pos++] || { type: 'EOF', value: 'EOF' }; }
  expect(type) {
    if (this.peek().type === type) return this.consume();
    this.errors.push(`Expected ${type}, got ${this.peek().type} ('${this.peek().value}') at line ${this.peek().line}`);
    return this.consume();
  }
  match(...types) { return types.includes(this.peek().type); }

  isTypeKeyword() { return ['INT','FLOAT_KW','CHAR_KW','BOOL','VOID'].includes(this.peek().type); }

  parse() {
    const prog = new ASTNode('Program', 'Program');
    while (!this.match('EOF')) {
      try {
        prog.children.push(this.parseStatement());
      } catch(e) {
        this.errors.push(e.message);
        this.consume();
      }
    }
    return prog;
  }

  parseStatement() {
    if (this.isTypeKeyword()) return this.parseDeclaration();
    if (this.match('IF')) return this.parseIf();
    if (this.match('WHILE')) return this.parseWhile();
    if (this.match('FOR')) return this.parseFor();
    if (this.match('RETURN')) return this.parseReturn();
    if (this.match('LBRACE')) return this.parseBlock();
    if (this.match('BREAK')) { this.consume(); this.expect('SEMICOLON'); return new ASTNode('Break','break'); }
    if (this.match('CONTINUE')) { this.consume(); this.expect('SEMICOLON'); return new ASTNode('Continue','continue'); }
    return this.parseExpressionStatement();
  }

  parseDeclaration() {
    const typeToken = this.consume();
    const name = this.expect('IDENTIFIER');
    let init = null;
    if (this.match('ASSIGN')) {
      this.consume();
      init = this.parseExpression();
    }
    this.expect('SEMICOLON');
    const decl = new ASTNode('Declaration', `${typeToken.value} ${name.value}`);
    decl.children = [new ASTNode('Type', typeToken.value), new ASTNode('Identifier', name.value)];
    if (init) decl.children.push(new ASTNode('Init', '=', [init]));
    return decl;
  }

  parseIf() {
    this.expect('IF');
    this.expect('LPAREN');
    const cond = this.parseExpression();
    this.expect('RPAREN');
    const then = this.parseStatement();
    const node = new ASTNode('IfStatement', 'if');
    node.children = [new ASTNode('Condition', 'cond', [cond]), new ASTNode('Then', 'then', [then])];
    if (this.match('ELSE')) {
      this.consume();
      const els = this.parseStatement();
      node.children.push(new ASTNode('Else', 'else', [els]));
    }
    return node;
  }

  parseWhile() {
    this.expect('WHILE');
    this.expect('LPAREN');
    const cond = this.parseExpression();
    this.expect('RPAREN');
    const body = this.parseStatement();
    return new ASTNode('WhileStatement', 'while', [
      new ASTNode('Condition', 'cond', [cond]),
      new ASTNode('Body', 'body', [body])
    ]);
  }

  parseFor() {
    this.expect('FOR');
    this.expect('LPAREN');
    const init = this.match('SEMICOLON') ? null : (this.isTypeKeyword() ? this.parseDeclaration() : this.parseExpressionStatement());
    if (!init) this.expect('SEMICOLON');
    const cond = this.match('SEMICOLON') ? null : this.parseExpression();
    this.expect('SEMICOLON');
    const update = this.match('RPAREN') ? null : this.parseExpression();
    this.expect('RPAREN');
    const body = this.parseStatement();
    return new ASTNode('ForStatement', 'for', [
      new ASTNode('Init', 'init', init ? [init] : []),
      new ASTNode('Condition', 'cond', cond ? [cond] : []),
      new ASTNode('Update', 'update', update ? [update] : []),
      new ASTNode('Body', 'body', [body])
    ]);
  }

  parseReturn() {
    this.expect('RETURN');
    let val = null;
    if (!this.match('SEMICOLON')) val = this.parseExpression();
    this.expect('SEMICOLON');
    return new ASTNode('ReturnStatement', 'return', val ? [val] : []);
  }

  parseBlock() {
    this.expect('LBRACE');
    const block = new ASTNode('Block', '{ }');
    while (!this.match('RBRACE') && !this.match('EOF')) {
      block.children.push(this.parseStatement());
    }
    this.expect('RBRACE');
    return block;
  }

  parseExpressionStatement() {
    const expr = this.parseExpression();
    this.expect('SEMICOLON');
    return new ASTNode('ExpressionStatement', 'expr', [expr]);
  }

  parseExpression() { return this.parseAssignment(); }

  parseAssignment() {
    let left = this.parseOr();
    if (this.match('ASSIGN')) {
      const op = this.consume();
      const right = this.parseAssignment();
      return new ASTNode('Assignment', '=', [left, right]);
    }
    return left;
  }

  parseOr() {
    let left = this.parseAnd();
    while (this.match('OR')) {
      const op = this.consume();
      left = new ASTNode('BinaryOp', '||', [left, this.parseAnd()]);
    }
    return left;
  }

  parseAnd() {
    let left = this.parseEquality();
    while (this.match('AND')) {
      const op = this.consume();
      left = new ASTNode('BinaryOp', '&&', [left, this.parseEquality()]);
    }
    return left;
  }

  parseEquality() {
    let left = this.parseComparison();
    while (this.match('EQUALS','NOT_EQUALS')) {
      const op = this.consume();
      left = new ASTNode('BinaryOp', op.value, [left, this.parseComparison()]);
    }
    return left;
  }

  parseComparison() {
    let left = this.parseAddSub();
    while (this.match('LESS_THAN','GREATER_THAN','LESS_EQUAL','GREATER_EQUAL')) {
      const op = this.consume();
      left = new ASTNode('BinaryOp', op.value, [left, this.parseAddSub()]);
    }
    return left;
  }

  parseAddSub() {
    let left = this.parseMulDiv();
    while (this.match('PLUS','MINUS')) {
      const op = this.consume();
      left = new ASTNode('BinaryOp', op.value, [left, this.parseMulDiv()]);
    }
    return left;
  }

  parseMulDiv() {
    let left = this.parseUnary();
    while (this.match('MULTIPLY','DIVIDE','MODULO')) {
      const op = this.consume();
      left = new ASTNode('BinaryOp', op.value, [left, this.parseUnary()]);
    }
    return left;
  }

  parseUnary() {
    if (this.match('NOT','MINUS')) {
      const op = this.consume();
      return new ASTNode('UnaryOp', op.value, [this.parseUnary()]);
    }
    return this.parsePrimary();
  }

  parsePrimary() {
    const t = this.peek();
    if (this.match('INTEGER','FLOAT')) { this.consume(); return new ASTNode('Literal', t.value); }
    if (this.match('STRING')) { this.consume(); return new ASTNode('StringLiteral', t.value); }
    if (this.match('CHAR')) { this.consume(); return new ASTNode('CharLiteral', t.value); }
    if (this.match('TRUE','FALSE')) { this.consume(); return new ASTNode('BoolLiteral', t.value); }
    if (this.match('IDENTIFIER')) {
      this.consume();
      if (this.match('LPAREN')) {
        this.consume();
        const args = [];
        while (!this.match('RPAREN') && !this.match('EOF')) {
          args.push(this.parseExpression());
          if (this.match('COMMA')) this.consume();
        }
        this.expect('RPAREN');
        return new ASTNode('FunctionCall', t.value, args);
      }
      return new ASTNode('Identifier', t.value);
    }
    if (this.match('LPAREN')) {
      this.consume();
      const expr = this.parseExpression();
      this.expect('RPAREN');
      return new ASTNode('GroupExpr', '()', [expr]);
    }
    this.errors.push(`Unexpected token ${t.type} ('${t.value}') at line ${t.line}`);
    this.consume();
    return new ASTNode('Error', t.value);
  }
}

// ===== PHASE 3: SEMANTIC ANALYSIS =====
class SemanticAnalyzer {
  constructor(ast) {
    this.ast = ast;
    this.symbolTable = [];
    this.errors = [];
    this.warnings = [];
    this.scopes = [{}];
    this.scopeLevel = 0;
  }

  currentScope() { return this.scopes[this.scopes.length - 1]; }
  pushScope() { this.scopes.push({}); this.scopeLevel++; }
  popScope() { this.scopes.pop(); this.scopeLevel--; }

  declare(name, type, value = null, line = '?') {
    if (this.currentScope()[name]) {
      this.errors.push(`Variable '${name}' already declared in this scope`);
    } else {
      this.currentScope()[name] = { type, value };
      this.symbolTable.push({
        name, type,
        scope: this.scopeLevel === 0 ? 'global' : `local-${this.scopeLevel}`,
        value: value !== null ? String(value) : '—',
        line,
      });
    }
  }

  lookup(name) {
    for (let i = this.scopes.length - 1; i >= 0; i--) {
      if (this.scopes[i][name]) return this.scopes[i][name];
    }
    return null;
  }

  analyze() {
    this.visitNode(this.ast);
    return { symbolTable: this.symbolTable, errors: this.errors, warnings: this.warnings };
  }

  visitNode(node) {
    if (!node) return 'void';
    switch (node.type) {
      case 'Program': node.children.forEach(c => this.visitNode(c)); break;
      case 'Block':
        this.pushScope();
        node.children.forEach(c => this.visitNode(c));
        this.popScope();
        break;
      case 'Declaration':
        const typeNode = node.children.find(c => c.type === 'Type');
        const idNode = node.children.find(c => c.type === 'Identifier');
        const initNode = node.children.find(c => c.type === 'Init');
        let initType = null, initVal = null;
        if (initNode && initNode.children[0]) {
          initType = this.visitNode(initNode.children[0]);
          initVal = this.evalConst(initNode.children[0]);
        }
        if (typeNode && idNode) {
          if (initType && initType !== 'unknown' && typeNode.value !== initType && !(typeNode.value === 'float' && initType === 'int')) {
            this.warnings.push(`Type mismatch: '${idNode.value}' declared as ${typeNode.value} but assigned ${initType}`);
          }
          this.declare(idNode.value, typeNode.value, initVal);
        }
        break;
      case 'Assignment':
        const lhs = node.children[0];
        const rhs = node.children[1];
        const sym = this.lookup(lhs.value);
        if (!sym) this.errors.push(`Undeclared variable '${lhs.value}'`);
        const rhsType = this.visitNode(rhs);
        const rhsVal = this.evalConst(rhs);
        if (sym && rhsVal !== null) {
          // update value in symbol table
          const entry = this.symbolTable.find(s => s.name === lhs.value);
          if (entry) entry.value = String(rhsVal);
        }
        return sym ? sym.type : 'unknown';
      case 'BinaryOp':
        const lt = this.visitNode(node.children[0]);
        const rt = this.visitNode(node.children[1]);
        if (['==','!=','<','>','<=','>=','&&','||'].includes(node.value)) return 'bool';
        if (lt === 'float' || rt === 'float') return 'float';
        if (lt === 'int' && rt === 'int') return 'int';
        return 'unknown';
      case 'Identifier':
        const s = this.lookup(node.value);
        if (!s) { this.errors.push(`Use of undeclared variable '${node.value}'`); return 'unknown'; }
        return s.type;
      case 'Literal': return /\./.test(node.value) ? 'float' : 'int';
      case 'BoolLiteral': return 'bool';
      case 'StringLiteral': return 'string';
      case 'CharLiteral': return 'char';
      case 'IfStatement':
        const condT = this.visitNode(node.children[0]?.children[0]);
        node.children.slice(1).forEach(c => {
          if (c.type === 'Then' || c.type === 'Else') { this.pushScope(); this.visitNode(c.children[0]); this.popScope(); }
        });
        break;
      case 'WhileStatement':
        this.visitNode(node.children[0]?.children[0]);
        this.pushScope();
        this.visitNode(node.children[1]?.children[0]);
        this.popScope();
        break;
      case 'ExpressionStatement': return this.visitNode(node.children[0]);
      case 'ReturnStatement': return node.children[0] ? this.visitNode(node.children[0]) : 'void';
      case 'FunctionCall': return 'unknown'; // simplified
      case 'GroupExpr': return this.visitNode(node.children[0]);
      case 'UnaryOp': return this.visitNode(node.children[0]);
    }
    return 'void';
  }

  evalConst(node) {
    if (!node) return null;
    if (node.type === 'Literal') return parseFloat(node.value);
    if (node.type === 'BoolLiteral') return node.value === 'true' ? 1 : 0;
    if (node.type === 'GroupExpr') return this.evalConst(node.children[0]);
    if (node.type === 'BinaryOp' && node.children.length === 2) {
      const l = this.evalConst(node.children[0]);
      const r = this.evalConst(node.children[1]);
      if (l !== null && r !== null) {
        switch (node.value) {
          case '+': return l + r; case '-': return l - r;
          case '*': return l * r; case '/': return r !== 0 ? l / r : null;
          case '%': return r !== 0 ? l % r : null;
        }
      }
    }
    return null;
  }
}

// ===== PHASE 4: INTERMEDIATE CODE GENERATION =====
class ICGPhase {
  constructor(ast, symbolTable) {
    this.ast = ast;
    this.symbolTable = symbolTable;
    this.code = [];
    this.tempCount = 0;
    this.labelCount = 0;
  }

  newTemp() { return `t${++this.tempCount}`; }
  newLabel() { return `L${++this.labelCount}`; }
  emit(instruction) { this.code.push(instruction); }

  generate() {
    this.visitNode(this.ast);
    return this.code;
  }

  visitNode(node) {
    if (!node) return null;
    switch (node.type) {
      case 'Program': node.children.forEach(c => this.visitNode(c)); return null;
      case 'Block': node.children.forEach(c => this.visitNode(c)); return null;
      case 'Declaration': {
        const initNode = node.children.find(c => c.type === 'Init');
        const idNode = node.children.find(c => c.type === 'Identifier');
        const typeNode = node.children.find(c => c.type === 'Type');
        if (initNode && idNode) {
          const val = this.visitNode(initNode.children[0]);
          this.emit(`${idNode.value} = ${val}`);
        }
        return null;
      }
      case 'ExpressionStatement': return this.visitNode(node.children[0]);
      case 'Assignment': {
        const rhs = this.visitNode(node.children[1]);
        this.emit(`${node.children[0].value} = ${rhs}`);
        return node.children[0].value;
      }
      case 'BinaryOp': {
        const l = this.visitNode(node.children[0]);
        const r = this.visitNode(node.children[1]);
        const t = this.newTemp();
        this.emit(`${t} = ${l} ${node.value} ${r}`);
        return t;
      }
      case 'UnaryOp': {
        const operand = this.visitNode(node.children[0]);
        const t = this.newTemp();
        this.emit(`${t} = ${node.value}${operand}`);
        return t;
      }
      case 'Identifier': return node.value;
      case 'Literal': return node.value;
      case 'BoolLiteral': return node.value;
      case 'StringLiteral': return node.value;
      case 'GroupExpr': return this.visitNode(node.children[0]);
      case 'IfStatement': {
        const condNode = node.children[0]?.children[0];
        const thenNode = node.children[1]?.children[0];
        const elseNode = node.children[2]?.children[0];
        const condVal = this.visitNode(condNode);
        const lTrue = this.newLabel(), lFalse = this.newLabel(), lEnd = this.newLabel();
        this.emit(`if ${condVal} goto ${lTrue}`);
        this.emit(`goto ${lFalse}`);
        this.emit(`${lTrue}:`);
        this.visitNode(thenNode);
        if (elseNode) { this.emit(`goto ${lEnd}`); this.emit(`${lFalse}:`); this.visitNode(elseNode); this.emit(`${lEnd}:`); }
        else { this.emit(`${lFalse}:`); }
        return null;
      }
      case 'WhileStatement': {
        const lStart = this.newLabel(), lEnd = this.newLabel();
        this.emit(`${lStart}:`);
        const condVal = this.visitNode(node.children[0]?.children[0]);
        this.emit(`if !${condVal} goto ${lEnd}`);
        this.visitNode(node.children[1]?.children[0]);
        this.emit(`goto ${lStart}`);
        this.emit(`${lEnd}:`);
        return null;
      }
      case 'ForStatement': {
        this.visitNode(node.children[0]?.children[0]);
        const lStart = this.newLabel(), lEnd = this.newLabel();
        this.emit(`${lStart}:`);
        const condVal = node.children[1]?.children[0] ? this.visitNode(node.children[1].children[0]) : '1';
        this.emit(`if !${condVal} goto ${lEnd}`);
        this.visitNode(node.children[3]?.children[0]);
        if (node.children[2]?.children[0]) this.visitNode(node.children[2].children[0]);
        this.emit(`goto ${lStart}`);
        this.emit(`${lEnd}:`);
        return null;
      }
      case 'ReturnStatement': {
        const val = node.children[0] ? this.visitNode(node.children[0]) : '';
        this.emit(`return ${val}`);
        return null;
      }
      case 'FunctionCall': {
        const args = node.children.map(a => this.visitNode(a));
        args.forEach(a => this.emit(`param ${a}`));
        const t = this.newTemp();
        this.emit(`${t} = call ${node.value}, ${args.length}`);
        return t;
      }
      default: return null;
    }
  }
}

// ===== PHASE 5: CODE OPTIMIZATION =====
class Optimizer {
  constructor(code) {
    this.original = [...code];
    this.code = [...code];
    this.optimizations = [];
  }

  optimize() {
    this.constantFolding();
    this.constantPropagation();
    this.deadCodeElimination();
    this.strengthReduction();
    this.algebraicSimplification();
    return { original: this.original, optimized: this.code, optimizations: this.optimizations };
  }

  // Evaluate simple arithmetic on literals
  evalArith(l, op, r) {
    const lv = parseFloat(l), rv = parseFloat(r);
    if (isNaN(lv) || isNaN(rv)) return null;
    switch(op) {
      case '+': return lv + rv;
      case '-': return lv - rv;
      case '*': return lv * rv;
      case '/': return rv !== 0 ? (lv / rv) : null;
      case '%': return rv !== 0 ? (lv % rv) : null;
    }
    return null;
  }

  isLiteral(v) { return /^-?\d+(\.\d+)?$/.test(v); }

  // Constant Folding: t = 3 + 7 → t = 10
  constantFolding() {
    this.code = this.code.map(line => {
      const m = line.match(/^(\w+)\s*=\s*(-?[\d.]+)\s*([+\-*\/%])\s*(-?[\d.]+)$/);
      if (m) {
        const result = this.evalArith(m[2], m[3], m[4]);
        if (result !== null) {
          const disp = Number.isInteger(result) ? result : parseFloat(result.toFixed(4));
          this.optimizations.push({ type: 'Constant Folding', desc: `${line}  →  ${m[1]} = ${disp}` });
          return `${m[1]} = ${disp}`;
        }
      }
      return line;
    });
  }

  // Constant Propagation: propagate known constant values
  constantPropagation() {
    const constMap = {};
    this.code = this.code.map(line => {
      // Detect assignments of constants
      const assignConst = line.match(/^(\w+)\s*=\s*(-?[\d.]+)$/);
      if (assignConst) { constMap[assignConst[1]] = assignConst[2]; return line; }

      // Replace variables with constants in expressions
      let newLine = line;
      for (const [k, v] of Object.entries(constMap)) {
        const re = new RegExp(`\\b${k}\\b`, 'g');
        const candidate = newLine.replace(re, v);
        if (candidate !== newLine) {
          this.optimizations.push({ type: 'Constant Propagation', desc: `${newLine}  →  ${candidate}` });
          newLine = candidate;
        }
      }

      // If assigning a non-constant, invalidate
      const assignAny = newLine.match(/^(\w+)\s*=/);
      if (assignAny && !newLine.match(/^(\w+)\s*=\s*(-?[\d.]+)$/)) {
        delete constMap[assignAny[1]];
      }
      return newLine;
    });
    // Second-pass folding after propagation
    this.code = this.code.map(line => {
      const m = line.match(/^(\w+)\s*=\s*(-?[\d.]+)\s*([+\-*\/%])\s*(-?[\d.]+)$/);
      if (m) {
        const result = this.evalArith(m[2], m[3], m[4]);
        if (result !== null) {
          const disp = Number.isInteger(result) ? result : parseFloat(result.toFixed(4));
          this.optimizations.push({ type: 'Constant Folding', desc: `${line}  →  ${m[1]} = ${disp}` });
          return `${m[1]} = ${disp}`;
        }
      }
      return line;
    });
  }

  // Dead Code Elimination: t = x + 0 → t = x (algebraic identity)
  algebraicSimplification() {
    this.code = this.code.map(line => {
      // x + 0 or 0 + x → x
      let m = line.match(/^(\w+)\s*=\s*(\w+)\s*\+\s*0$/);
      if (m) { this.optimizations.push({ type: 'Algebraic Simplification', desc: `${line}  →  ${m[1]} = ${m[2]}` }); return `${m[1]} = ${m[2]}`; }
      m = line.match(/^(\w+)\s*=\s*0\s*\+\s*(\w+)$/);
      if (m) { this.optimizations.push({ type: 'Algebraic Simplification', desc: `${line}  →  ${m[1]} = ${m[2]}` }); return `${m[1]} = ${m[2]}`; }
      // x * 1 or 1 * x → x
      m = line.match(/^(\w+)\s*=\s*(\w+)\s*\*\s*1$/);
      if (m) { this.optimizations.push({ type: 'Algebraic Simplification', desc: `${line}  →  ${m[1]} = ${m[2]}` }); return `${m[1]} = ${m[2]}`; }
      m = line.match(/^(\w+)\s*=\s*1\s*\*\s*(\w+)$/);
      if (m) { this.optimizations.push({ type: 'Algebraic Simplification', desc: `${line}  →  ${m[1]} = ${m[2]}` }); return `${m[1]} = ${m[2]}`; }
      // x * 0 or 0 * x → 0
      m = line.match(/^(\w+)\s*=\s*(\w+)\s*\*\s*0$/);
      if (m) { this.optimizations.push({ type: 'Algebraic Simplification', desc: `${line}  →  ${m[1]} = 0` }); return `${m[1]} = 0`; }
      m = line.match(/^(\w+)\s*=\s*0\s*\*\s*(\w+)$/);
      if (m) { this.optimizations.push({ type: 'Algebraic Simplification', desc: `${line}  →  ${m[1]} = 0` }); return `${m[1]} = 0`; }
      // x - 0 → x
      m = line.match(/^(\w+)\s*=\s*(\w+)\s*-\s*0$/);
      if (m) { this.optimizations.push({ type: 'Algebraic Simplification', desc: `${line}  →  ${m[1]} = ${m[2]}` }); return `${m[1]} = ${m[2]}`; }
      return line;
    });
  }

  // Strength Reduction: x * 2 → x + x (or x << 1)
  strengthReduction() {
    this.code = this.code.map(line => {
      const m = line.match(/^(\w+)\s*=\s*(\w+)\s*\*\s*2$/);
      if (m && !this.isLiteral(m[2])) {
        this.optimizations.push({ type: 'Strength Reduction', desc: `${line}  →  ${m[1]} = ${m[2]} + ${m[2]}` });
        return `${m[1]} = ${m[2]} + ${m[2]}`;
      }
      return line;
    });
  }

  // Dead Code Elimination: remove temporary assignments never used
  deadCodeElimination() {
    const usage = new Set();
    // First collect all uses
    this.code.forEach(line => {
      const m = line.match(/^(\w+)\s*=\s*(.+)$/);
      if (m) {
        const rhs = m[2];
        [...rhs.matchAll(/\b([a-zA-Z_]\w*)\b/g)].forEach(match => usage.add(match[1]));
      }
      // Labels, ifs, gotos, returns
      [...line.matchAll(/\b([a-zA-Z_]\w*)\b/g)].forEach(match => usage.add(match[1]));
    });

    const filtered = this.code.filter(line => {
      const m = line.match(/^(t\d+)\s*=\s*/);
      if (m && !usage.has(m[1])) {
        this.optimizations.push({ type: 'Dead Code Elimination', desc: `Removed unused: ${line}` });
        return false;
      }
      return true;
    });
    if (filtered.length < this.code.length) this.code = filtered;
  }
}

// ===== PHASE 6: CODE GENERATION =====
class CodeGenerator {
  constructor(optimizedCode, symbolTable) {
    this.code = optimizedCode;
    this.symbolTable = symbolTable;
    this.assembly = [];
    this.registerMap = {};
    this.registers = ['R0', 'R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'R7'];
    this.nextReg = 0;
    this.stackOffset = 0;
    this.varOffsets = {};
  }

  allocReg(name) {
    if (this.registerMap[name]) return this.registerMap[name];
    if (this.nextReg < this.registers.length) {
      this.registerMap[name] = this.registers[this.nextReg++];
      return this.registerMap[name];
    }
    // Spill: use stack
    this.stackOffset += 4;
    return `[SP-${this.stackOffset}]`;
  }

  getReg(name) {
    if (/^-?\d+(\.\d+)?$/.test(name)) return `#${name}`; // immediate
    return this.registerMap[name] || this.allocReg(name);
  }

  emit(op, args = '', comment = '') {
    this.assembly.push({ op, args, comment });
  }

  generate() {
    // prologue
    this.emit('; --- Program Start ---');
    this.emit('PUSH', 'FP', 'Save frame pointer');
    this.emit('MOV', 'FP, SP', 'Set up stack frame');

    // Allocate stack for variables
    const vars = this.symbolTable.filter(s => s.scope === 'global' || s.scope === 'local-1');
    vars.forEach((v, i) => {
      const off = (i + 1) * 4;
      this.varOffsets[v.name] = off;
      this.emit('SUB', `SP, SP, #4`, `Allocate ${v.name}`);
    });

    this.code.forEach(line => {
      if (!line.trim()) return;

      // Label
      if (/^\w+:$/.test(line.trim())) {
        this.emit(`${line.trim()}`);
        return;
      }
      // goto
      if (/^goto\s+\w+$/.test(line.trim())) {
        const lbl = line.trim().split(/\s+/)[1];
        this.emit('JMP', lbl, 'Unconditional jump');
        return;
      }
      // if cond goto label
      let m = line.match(/^if\s+(!?)(\S+)\s+goto\s+(\w+)$/);
      if (m) {
        const neg = m[1] === '!';
        const cond = this.getReg(m[2]);
        this.emit('CMP', `${cond}, #0`, 'Compare condition');
        this.emit(neg ? 'JE' : 'JNE', m[3], neg ? 'Jump if false' : 'Jump if true');
        return;
      }
      // return
      m = line.match(/^return\s*(.*)$/);
      if (m) {
        if (m[1].trim()) this.emit('MOV', `R0, ${this.getReg(m[1].trim())}`, 'Return value');
        this.emit('MOV', 'SP, FP', 'Restore stack');
        this.emit('POP', 'FP', 'Restore frame pointer');
        this.emit('RET', '', 'Return from function');
        return;
      }
      // param
      m = line.match(/^param\s+(.+)$/);
      if (m) { this.emit('PUSH', this.getReg(m[1].trim()), `Pass param ${m[1].trim()}`); return; }
      // function call: t = call fn, n
      m = line.match(/^(\w+)\s*=\s*call\s+(\w+),\s*(\d+)$/);
      if (m) {
        this.emit('CALL', m[2], `Call ${m[2]}`);
        this.emit('MOV', `${this.allocReg(m[1])}, R0`, 'Store return value');
        if (parseInt(m[3]) > 0) this.emit('ADD', `SP, SP, #${parseInt(m[3])*4}`, 'Clean args from stack');
        return;
      }
      // binary op: t = a op b
      m = line.match(/^(\w+)\s*=\s*(\S+)\s*([+\-*\/%<>]|==|!=|<=|>=|&&|\|\|)\s*(\S+)$/);
      if (m) {
        const dst = this.allocReg(m[1]);
        const src1 = this.getReg(m[2]);
        const src2 = this.getReg(m[4]);
        const opMap = {'+':'ADD','-':'SUB','*':'MUL','/':'DIV','%':'MOD','<':'SLT','>':'SGT','<=':'SLE','>=':'SGE','==':'SEQ','!=':'SNE','&&':'AND','||':'OR'};
        const op = opMap[m[3]] || 'OP';
        this.emit('MOV', `R_tmp, ${src1}`, `Load ${m[2]}`);
        this.emit(op, `${dst}, R_tmp, ${src2}`, `${m[2]} ${m[3]} ${m[4]}`);
        return;
      }
      // unary op
      m = line.match(/^(\w+)\s*=\s*([!\-])(\S+)$/);
      if (m) {
        const dst = this.allocReg(m[1]);
        const src = this.getReg(m[3]);
        this.emit(m[2] === '-' ? 'NEG' : 'NOT', `${dst}, ${src}`, `Unary ${m[2]}${m[3]}`);
        return;
      }
      // assignment: dst = src
      m = line.match(/^(\w+)\s*=\s*(.+)$/);
      if (m) {
        const dst = this.allocReg(m[1]);
        const src = this.getReg(m[2].trim());
        this.emit('MOV', `${dst}, ${src}`, `${m[1]} = ${m[2].trim()}`);
        return;
      }
    });

    // epilogue
    this.emit('MOV', 'SP, FP', 'Restore stack');
    this.emit('POP', 'FP', 'Restore frame pointer');
    this.emit('RET', '', 'End of program');

    return { assembly: this.assembly, registerMap: this.registerMap };
  }
}

// ===== MAIN COMPILE FUNCTION =====
function compile(sourceCode) {
  // Phase 1
  const lexer = new Lexer(sourceCode);
  const tokens = lexer.tokenize();

  // Phase 2
  const parser = new Parser(tokens);
  const ast = parser.parse();

  // Phase 3
  const semantic = new SemanticAnalyzer(ast);
  const semanticResult = semantic.analyze();

  // Phase 4
  const icg = new ICGPhase(ast, semanticResult.symbolTable);
  const tacCode = icg.generate();

  // Phase 5
  const optimizer = new Optimizer(tacCode);
  const optResult = optimizer.optimize();

  // Phase 6
  const codegen = new CodeGenerator(optResult.optimized, semanticResult.symbolTable);
  const codegenResult = codegen.generate();

  return {
    tokens,
    ast,
    semanticResult,
    tacCode,
    optResult,
    codegenResult,
    lexerErrors: lexer.errors,
    parserErrors: parser.errors,
  };
}
