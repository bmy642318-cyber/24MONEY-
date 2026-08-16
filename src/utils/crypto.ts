export function generateTelemetryHash(prefix = '0xPAY_'): string {
  const chars = '0123456789abcdefABCDEF';
  let hash = prefix;
  for (let i = 0; i < 32; i++) {
    hash += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return hash;
}

export function generateNodeLog(nodeNumber?: number, machineType = 'CA-1'): { node: number; hash: string; type: string; timestamp: string } {
  const node = nodeNumber || Math.floor(100 + Math.random() * 900);
  const types = ['CA-1', 'CA-2', 'CA-3', 'CA-4', 'CA-5', 'CA-6', 'CA-7'];
  const type = machineType || types[Math.floor(Math.random() * types.length)];
  return {
    node,
    type,
    hash: generateTelemetryHash(),
    timestamp: new Date().toLocaleTimeString([], { hour12: false })
  };
}

export function formatUGX(val: number): string {
  return 'UGX ' + (val || 0).toLocaleString('en-US');
}
