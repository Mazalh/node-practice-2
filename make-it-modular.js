const filter = require('./filter')

const dir = process.argv[2]
const ext = process.argv[3]

filter(dir, ext, (err, list) => {
  if (err) return console.error(err)

  list.forEach(file => {
    console.log(file)
  })
})