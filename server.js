const http = require('http')
const fs = require('fs')
const path = require('path')

const PORT = 3000

// Route map ,matches URL paths
var routes = {
  '/': 'home.html',
  '/home': 'home.html',
  '/about': 'about.html',
  '/contact': 'contact.html'
}
// This function reads the HTML file from folder and sends it back to the browser
function serveFile(res, filename, statusCode) {
  if(!statusCode) statusCode = 200
  var filePath = path.join(__dirname, 'pages', filename)
  fs.readFile(filePath, 'utf8', function(err, data) {
    if (err) {
      res.writeHead(500, {'Content-Type': 'text/plain'})
      res.end('500 error')
      return
    }
// Send the file content with 200 OK status and tell browser it's HTML
    res.writeHead(statusCode, {'Content-Type': 'text/html'})
    res.end(data)
  })
}
// This function executes every time someone visits the server
function requestHandler(req, res) {
  var urlPath = req.url.split('?')[0]
  console.log(req.method, urlPath)
  if (routes[urlPath]) {
    serveFile(res, routes[urlPath], 200)
  } else {
    serveFile(res, '404.html', 404) // If path not found, serve the 404 page with a 404 status code
  }
}

var server = http.createServer(requestHandler)
server.listen(PORT, function() { // Start the server on port 3000
  console.log('server running on http://localhost:' + PORT)
})
