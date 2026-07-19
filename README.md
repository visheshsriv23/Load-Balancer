# Monolithic Layer 7 Load Balancer

A lightweight, high-performance Layer 7 reverse proxy and load balancer consolidated into a single executable Node.js script. This project demonstrates core networking systems architecture, concurrent connection tracking, and request routing strategies (Round Robin and Least Connections).

## 🚀 Features

- **All-in-One Architecture**: Consolidates mock backend generation, reverse proxy routing logic, and automated traffic testing into a single file (`app.js`).
- **Layer 7 Proxying**: Intercepts and tunnels HTTP requests seamlessly using `http-proxy`.
- **Round-Robin Scheduling**: Sequential traffic distribution across target nodes using a deterministic array pointer.
- **Least Connections Routing**: Minimizes resource strain by sorting available servers by active connection counters in real-time.
- **CLI Flags**: Intuitive terminal arguments determine whether the file acts as a cluster of backends, the proxy gateway, or a traffic tester.

---

## 📁 File Structure

- `app.js`: The monolithic file containing configuration pools, algorithm handlers, the HTTP reverse proxy server, mock cluster logic, and the automated test runner.
- `package.json`: Manages the project's proxy engine dependency.

---

## ⚙️ Configuration

Open `app.js` to directly modify the running configuration at the top of the file:

```javascript
const config = {
  port: 5000,
  algorithm: 'leastConnections', // Options: 'roundRobin' | 'leastConnections'
  servers: [
    { host: '127.0.0.1', port: 3001, timeout: 500, connections: 0 },
    { host: '127.0.0.1', port: 3002, timeout: 500, connections: 0 },
    { host: '127.0.0.1', port: 3003, timeout: 500, connections: 0 }
  ]
};
