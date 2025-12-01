const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const MIME_TYPES = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
};

const server = http.createServer((req, res) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);

    // Handle default route
    let filePath = '.' + req.url;
    if (filePath === './') {
        filePath = './index.html';
    }

    // Prevent directory traversal
    const cleanPath = path.normalize(filePath).replace(/^(\.\.[\/\\])+/, '');
    
    // Get file extension
    const extname = String(path.extname(filePath)).toLowerCase();
    const contentType = MIME_TYPES[extname] || 'application/octet-stream';

    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                // 404 Not Found
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>404 Not Found</h1><p>The file you requested does not exist.</p>', 'utf-8');
                console.log(' -> 404 Not Found');
            } else {
                // 500 Server Error
                res.writeHead(500);
                res.end(`Sorry, check with the site admin for error: ${error.code} ..\n`);
                console.log(` -> 500 Error: ${error.code}`);
            }
        } else {
            // 200 OK
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

server.listen(PORT, () => {
    console.log(`\n🚀 Server running at: http://localhost:${PORT}/`);
    console.log(`📂 Serving files from: ${process.cwd()}`);
    console.log('Press Ctrl+C to stop.\n');
});

