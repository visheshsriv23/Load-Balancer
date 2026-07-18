const httpProxy = require('http-proxy');

const proxy = httpProxy.createProxyServer({});

let current = 0;
const leastConnections = (req, res, servers) => {
    servers.sort((a, b) => a.connections - b.connections);
    const target = servers[0];
    target.connections++
    console.log(target);

    proxy.web(req, res, { target: `http://${target.host}:${target.port}` });
    res.on('finish', () => {
        target.connections--;
    });
}
module.exports = leastConnections;