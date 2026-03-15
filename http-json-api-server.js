const http = require('http')
const url = require('url')

function parseTime(time) {
  return {
    hour: time.getHours(),
    minute: time.getMinutes(),
    second: time.getSeconds()
  }
}

function unixTime(time) {
  return {
    unixtime: time.getTime()
  }
}

const server = http.createServer((req, res) => {
  const parsed = url.parse(req.url, true)
  const time = new Date(parsed.query.iso)

  let result

  if (parsed.pathname === '/api/parsetime') {
    result = parseTime(time)
  } else if (parsed.pathname === '/api/unixtime') {
    result = unixTime(time)
  }

  if (result) {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(result))
  }
})

server.listen(process.argv[2])