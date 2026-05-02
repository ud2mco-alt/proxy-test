const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = 3000;

// This proxies all requests to Google
app.use('/', createProxyMiddleware({
    target: 'https://www.google.com',
    changeOrigin: true,
    cookieDomainRewrite: "localhost",
    onProxyRes: function (proxyRes, req, res) {
        // Deletes security headers that might block the page from loading in an iframe
        delete proxyRes.headers['content-security-policy'];
        delete proxyRes.headers['x-frame-options'];
    }
}));

app.listen(PORT, () => {
    console.log(`Proxy server is running on http://localhost:${PORT}`);
});