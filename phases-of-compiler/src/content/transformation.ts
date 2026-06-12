import { SAMPLE_STATEMENT } from './compilerPhases'

export type TransformationStep = {
  title: string
  subtitle?: string
  code: string[]
}

export const TRANSFORMATION_STEPS: TransformationStep[] = [
  {
    title: '1. Source Statement',
    code: [SAMPLE_STATEMENT],
  },
  {
    title: '2. Lexical Analysis Output (Tokens)',
    code: ['<id,1> <assign,-> <id,2> <plus,-> <id,3> <mul,-> <num,60>'],
  },
  {
    title: '3. Syntax Tree',
    subtitle: 'A simple expression tree',
    code: [
      '        =',
      '      /   \\',
      ' position    +',
      '           /   \\',
      '      initial    *',
      '               /   \\',
      '            rate    60',
    ],
  },
  {
    title: '4. Semantic Note',
    subtitle: 'Implicit conversion (if needed)',
    code: ['inttofloat(60)'],
  },
  {
    title: '5. Intermediate Code (Three-address code)',
    code: ['t1 = inttofloat(60)', 't2 = rate * t1', 't3 = initial + t2', 'position = t3'],
  },
  {
    title: '6. Optimized Code',
    code: ['t1 = rate * 60.0', 'position = initial + t1'],
  },
  {
    title: '7. Final Target Code',
    subtitle: 'Assembly-style output',
    code: ['LOAD R1, rate', 'MULF R1, 60.0', 'LOAD R2, initial', 'ADD R2, R1', 'STORE position, R2'],
  },
]

