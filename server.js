const http = require('http');
const roundRobin = require('./roundRobin');
const leastConnections = require('./leastConnections');
const serverConfig = require('./config.json').servers;

const servers = serverConfig.map(server => ({
    ...server,
    connections: 0
}))

const loadBalancingAlgorithm = "leastConnections"; // Change this to "roundRobin" or "leastConnections"

const server = http.createServer((req, res) => {
    if (loadBalancingAlgorithm === "roundRobin") {
        roundRobin(req, res, servers);
    }
    else if (loadBalancingAlgorithm === "leastConnections") {
        leastConnections(req, res, servers);
    } else {
        res.writeHead(500);
        res.end("Load balancing algorithm not supported");
    }
})
server.listen(5000, () => {
    console.log(`Load balancer running at http://localhost:5000/`);
})
