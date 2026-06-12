export type PhaseId =
  | 'lexical'
  | 'syntax'
  | 'semantic'
  | 'icg'
  | 'optimization'
  | 'codegen'

export type CompilerPhase = {
  id: PhaseId
  number: string
  name: string
  badge: string
  color: string
  description: string
  inputTitle: string
  inputBody: string
  outputTitle: string
  outputBody: string
  chips: string[]
  helperNote?: string
}

export const SAMPLE_STATEMENT = 'position = initial + rate * 60'

export const COMPILER_PHASES: CompilerPhase[] = [
  {
    id: 'lexical',
    number: '01',
    name: 'Lexical Analysis',
    badge: 'Scanner',
    color: '#5B5BF7',
    description:
      'Reads the source program as a stream of characters and groups them into lexemes. Produces tokens such as identifiers, operators, and constants, while discarding whitespace and comments before sending the token stream to the parser.',
    inputTitle: 'Source characters',
    inputBody: '(position = initial + rate * 60)',
    outputTitle: 'Token stream',
    outputBody: '<id,1> <=> <id,2> <+> <id,3> <*> <num,60>',
    chips: ['Scanning', 'Lexemes', 'Tokens', 'Whitespace Removal', 'Identifiers', 'Operators'],
    helperNote: 'Tokens carry attributes (e.g., symbol-table references) used in later phases.',
  },
  {
    id: 'syntax',
    number: '02',
    name: 'Syntax Analysis',
    badge: 'Parser',
    color: '#00B8F0',
    description:
      'Takes the token stream from lexical analysis and checks whether the statement follows the grammar of the language. Builds a parse tree or syntax tree that represents the structural hierarchy of the expression.',
    inputTitle: 'Token stream',
    inputBody: '<id,1> <=> <id,2> <+> <id,3> <*> <num,60>',
    outputTitle: 'Syntax tree',
    outputBody: "Assignment with '+' and '*' precedence",
    chips: ['Parsing', 'Grammar Check', 'Parse Tree', 'Operator Precedence', 'Associativity', 'Structure'],
    helperNote: 'This phase ensures the structure is valid before meaning (types/scopes) is checked.',
  },
  {
    id: 'semantic',
    number: '03',
    name: 'Semantic Analysis',
    badge: 'Type Checker',
    color: '#00C78C',
    description:
      'Uses the syntax tree and symbol table to verify semantic consistency. Performs type checking, validates identifier usage, and inserts implicit conversions when required, such as converting integer 60 into float 60.0.',
    inputTitle: 'Syntax tree',
    inputBody: '(id3 = integer,\n60 = integer)',
    outputTitle: 'Annotated tree',
    outputBody: '(inttofloat node added for 60)',
    chips: ['Type Checking', 'Type Coercion', 'inttofloat', 'Scope Resolution', 'Symbol Table Use', 'Semantic Rules'],
    helperNote: 'Semantic checks keep program meaning consistent with declarations and types.',
  },
  {
    id: 'icg',
    number: '04',
    name: 'Intermediate Code Generation',
    badge: 'IR Generator',
    color: '#F5A623',
    description:
      'Transforms the annotated syntax tree into a machine-independent intermediate representation, typically three-address code. This makes the program easier to optimize and later translate into target code.',
    inputTitle: 'Annotated tree',
    inputBody: '(type-safe expression)',
    outputTitle: 'Three-address code',
    outputBody: 't1 = inttofloat(60)\nt2 = id3 * t1\nt3 = id2 + t2\nid1 = t3',
    chips: ['IR', 'Three-Address Code', 'Temporaries', 'Machine Independent', 'Translation Step'],
    helperNote: 'IR is designed for analysis + optimization, not for direct execution.',
  },
  {
    id: 'optimization',
    number: '05',
    name: 'Code Optimization',
    badge: 'Optimizer',
    color: '#FF4D4F',
    description:
      'Improves the intermediate representation by reducing unnecessary operations and simplifying expressions. It removes redundant temporaries and prepares a shorter, faster version of the code for final generation.',
    inputTitle: 'Unoptimized IR',
    inputBody: 't1, t2, t3 sequence',
    outputTitle: 'Optimized IR',
    outputBody: 't1 = id3 * 60.0\nid1 = id2 + t1',
    chips: ['Optimization', 'Temporary Reduction', 'Constant Handling', 'Simplification', 'Efficiency'],
    helperNote: 'All optimizations must preserve observable program behavior.',
  },
  {
    id: 'codegen',
    number: '06',
    name: 'Code Generation',
    badge: 'Back End',
    color: '#8A5CFF',
    description:
      'Converts the optimized intermediate representation into target machine code or assembly-like instructions. This phase assigns registers or memory locations and emits the final low-level operations.',
    inputTitle: 'Optimized IR',
    inputBody: 't1 = id3 * 60.0\nid1 = id2 + t1',
    outputTitle: 'Target code',
    outputBody: 'LDF R2, id3\nMULF R2, #60.0\nLDF R0, id2\nADDF R0, R2\nSTF id1, R0',
    chips: ['Target Code', 'Registers', 'Instruction Selection', 'Memory Mapping', 'Back End'],
    helperNote: 'Register allocation + instruction selection depend on the target architecture.',
  },
]

