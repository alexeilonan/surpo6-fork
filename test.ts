import { mul } from './calc.ts'
const actual = mul(6, 7)
console.log('6 * 7 =', actual)
process.exitCode = actual === 42 ? 0 : 1
