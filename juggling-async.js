const http = require('http')

let results = []
let count = 0

function printResults() {
  results.forEach(result => console.log(result))
}

function httpGet(index) {
  http.get(process.argv[2 + index], res => {
    let data = ''

    res.on('data', chunk => data += chunk)
    res.on('end', () => {
      results[index] = data
      count++

      if (count === 3) {
        printResults()
      }
    })
  })
}

for (let i = 0; i < 3; i++) {
  httpGet(i)
}