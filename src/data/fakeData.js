// src/data/fakeData.js
// All fake/demo data used throughout the dashboard

export const systemStats = [
  { id: 1, label: 'CPU Usage', value: 73, unit: '%', color: 'green', status: 'normal' },
  { id: 2, label: 'RAM Usage', value: 61, unit: '%', color: 'blue', status: 'normal' },
  { id: 3, label: 'Network I/O', value: 89, unit: '%', color: 'yellow', status: 'warning' },
  { id: 4, label: 'Disk Usage', value: 45, unit: '%', color: 'green', status: 'normal' },
  { id: 5, label: 'Temperature', value: 68, unit: '°C', color: 'red', status: 'critical' },
  { id: 6, label: 'Uptime', value: 99.7, unit: '%', color: 'green', status: 'normal' },
];

export const activityLogs = [
  { id: 1, time: '23:41:07', type: 'SUCCESS', ip: '192.168.1.1', msg: 'Secure tunnel established', color: 'green' },
  { id: 2, time: '23:41:05', type: 'WARNING', ip: '10.0.0.45', msg: 'Suspicious packet detected', color: 'yellow' },
  { id: 3, time: '23:41:02', type: 'BLOCKED', ip: '203.45.12.9', msg: 'Intrusion attempt blocked', color: 'red' },
  { id: 4, time: '23:40:58', type: 'INFO', ip: '172.16.0.23', msg: 'Port scan detected on 8080', color: 'blue' },
  { id: 5, time: '23:40:54', type: 'SUCCESS', ip: '192.168.1.1', msg: 'Firewall rules updated', color: 'green' },
  { id: 6, time: '23:40:51', type: 'WARNING', ip: '185.234.219.4', msg: 'TOR exit node connection', color: 'yellow' },
  { id: 7, time: '23:40:48', type: 'BLOCKED', ip: '91.108.4.16', msg: 'DDoS attack mitigated', color: 'red' },
  { id: 8, time: '23:40:45', type: 'INFO', ip: '172.16.0.100', msg: 'SSL certificate renewed', color: 'blue' },
  { id: 9, time: '23:40:40', type: 'SUCCESS', ip: '10.0.0.1', msg: 'Backup completed successfully', color: 'green' },
  { id: 10, time: '23:40:38', type: 'WARNING', ip: '45.33.32.156', msg: 'Brute force attempt detected', color: 'yellow' },
];

export const networkNodes = [
  { id: 'node-1', label: 'MAIN SERVER', ip: '192.168.1.1', status: 'online', ping: 2 },
  { id: 'node-2', label: 'DATABASE', ip: '192.168.1.5', status: 'online', ping: 8 },
  { id: 'node-3', label: 'LOAD BALANCER', ip: '192.168.1.10', status: 'online', ping: 4 },
  { id: 'node-4', label: 'BACKUP SRV', ip: '192.168.1.20', status: 'warning', ping: 45 },
  { id: 'node-5', label: 'FIREWALL', ip: '10.0.0.1', status: 'online', ping: 1 },
  { id: 'node-6', label: 'CDN NODE', ip: '104.21.44.0', status: 'offline', ping: 0 },
];

export const terminalLines = [
  { delay: 0, text: '> Initializing CyberOS v4.2.1...', color: 'green' },
  { delay: 400, text: '> Loading kernel modules... [OK]', color: 'green' },
  { delay: 800, text: '> Mounting encrypted volumes... [OK]', color: 'green' },
  { delay: 1200, text: '> Starting network services... [OK]', color: 'green' },
  { delay: 1600, text: '> Connecting to secure node [195.43.12.87]...', color: 'blue' },
  { delay: 2000, text: '> Authentication: RSA-4096 [VERIFIED]', color: 'green' },
  { delay: 2400, text: '> WARNING: 3 intrusion attempts blocked today', color: 'yellow' },
  { delay: 2800, text: '> Scanning network perimeter...', color: 'blue' },
  { delay: 3200, text: '> 256 hosts discovered | 12 ports open', color: 'green' },
  { delay: 3600, text: '> THREAT LEVEL: MODERATE', color: 'yellow' },
  { delay: 4000, text: '> All systems nominal. Welcome, OPERATOR.', color: 'green' },
];

export const projects = [
  {
    id: 1,
    name: 'PHANTOM NET',
    desc: 'Distributed anonymous network protocol with military-grade encryption and zero-knowledge proofs.',
    tags: ['Rust', 'Cryptography', 'P2P'],
    status: 'ACTIVE',
    progress: 87,
    color: 'green',
  },
  {
    id: 2,
    name: 'SHADOW SCAN',
    desc: 'AI-powered vulnerability scanner that maps attack surfaces and generates exploit signatures.',
    tags: ['Python', 'ML', 'Security'],
    status: 'BETA',
    progress: 64,
    color: 'blue',
  },
  {
    id: 3,
    name: 'GHOST SHELL',
    desc: 'Real-time intrusion detection system with behavioral analysis and honeypot deployment.',
    tags: ['Go', 'Docker', 'ML'],
    status: 'ACTIVE',
    progress: 92,
    color: 'green',
  },
  {
    id: 4,
    name: 'CIPHER VAULT',
    desc: 'Quantum-resistant password manager with biometric authentication and secure cloud sync.',
    tags: ['React', 'WebAssembly', 'AES-256'],
    status: 'STABLE',
    progress: 100,
    color: 'yellow',
  },
];

export const skills = [
  { name: 'Network Security', level: 94, color: 'green' },
  { name: 'Penetration Testing', level: 88, color: 'green' },
  { name: 'Cryptography', level: 82, color: 'blue' },
  { name: 'Malware Analysis', level: 76, color: 'yellow' },
  { name: 'Reverse Engineering', level: 79, color: 'blue' },
  { name: 'Exploit Development', level: 71, color: 'red' },
  { name: 'React / Frontend', level: 91, color: 'green' },
  { name: 'Rust / Systems', level: 85, color: 'green' },
  { name: 'Python / AI', level: 89, color: 'blue' },
  { name: 'DevSecOps', level: 83, color: 'green' },
];

export const ipTracker = {
  ip: '195.43.128.77',
  hostname: 'tor-exit-node.anonymous.net',
  city: 'Frankfurt',
  country: 'Germany',
  isp: 'Hetzner Online GmbH',
  org: 'AS24940',
  proxy: true,
  vpn: false,
  tor: true,
  threat: 'HIGH',
  lat: 50.1109,
  lon: 8.6821,
};

export const networkActivity = [
  { time: '00:00', inbound: 42, outbound: 28 },
  { time: '00:05', inbound: 78, outbound: 45 },
  { time: '00:10', inbound: 35, outbound: 62 },
  { time: '00:15', inbound: 91, outbound: 38 },
  { time: '00:20', inbound: 56, outbound: 71 },
  { time: '00:25', inbound: 43, outbound: 29 },
  { time: '00:30', inbound: 87, outbound: 54 },
  { time: '00:35', inbound: 65, outbound: 48 },
  { time: '00:40', inbound: 112, outbound: 77 },
  { time: '00:45', inbound: 48, outbound: 33 },
  { time: '00:50', inbound: 73, outbound: 61 },
  { time: '00:55', inbound: 59, outbound: 44 },
];

export const homeTypingLines = [
  'CYBERSECURITY ENGINEER',
  'PENETRATION TESTER',
  'FULL-STACK DEVELOPER',
  'NETWORK ARCHITECT',
  'ETHICAL HACKER',
];
