const http = require('node:http') // or you can simply write require('http') it is inbuilt node library

const server = http.createServer(function (req, res) {
  console.log(req)
  if (req.url === '/mummy') {
    res.end('Daddy :)')
    return
  }
  res.end('Hi ') // res.end will send the response and close the socket
})

console.log('server this')

server.listen(18)

/// This is http server inbuilt on node js . Express is a frame work which is written on top of this
// Read about why we use express not http module itself :)
