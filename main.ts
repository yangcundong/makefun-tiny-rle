f = require('fs')
n = f.readdirSync('/input')[0]
s = '' + f.readFileSync('/input/' + n)
f.writeFileSync('/output/' + n.slice(0,-2) + 'out', s.replace(/\d+\n|(.)\1*/g, m => m < 'A' ? '' : m.length + m[0]))
