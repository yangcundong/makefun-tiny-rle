const fs = require('fs')
const env = process.env
const inDir = env.MAKEFUN_INPUT_DIR || '/input'
const outDir = env.MAKEFUN_OUTPUT_DIR || '/output'
const name = fs.readdirSync(inDir)[0]
const text = fs.readFileSync(inDir + '/' + name, 'utf8')
const encoded = text.replace(/^\d+\n/, '').replace(/(.)\1*/g, m => m.length + m[0])
fs.writeFileSync(outDir + '/' + name.replace(/in$/, 'out'), encoded)
