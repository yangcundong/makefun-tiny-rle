f = require('fs')
n = f.readdirSync('/input')[0]
f.writeFileSync('/output/' + n.slice(0,-2) + 'out', ('' + f.readFileSync('/input/' + n)).replace(/\d+\n|(.)\1*/g, m => m < 'A' ? '' : m.length + m[0]))
