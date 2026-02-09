export const technologies = {
  'nursing-units': [
    { name: 'Mobile & Barcode', type: 'barcode', description: 'PAR count scanning' },
    { name: 'RFID Panel', type: 'rfid', description: 'Kanban replenishment' },
    { name: 'RFID Cabinet', type: 'rfid', description: 'Perpetual inventory' },
  ],
  'operating-rooms': [
    { name: 'Touch Screen & Barcode', type: 'touchscreen', description: 'Unitary capture' },
    { name: 'RFID Smart Cabinet', type: 'rfid', description: 'Automated tracking' },
    { name: 'Epic Tab Integration', type: 'integration', description: 'Embedded in EMR' },
  ],
  'cath-lab-ir': [
    { name: 'Touch Screen & Barcode', type: 'touchscreen', description: 'Point-of-use capture' },
    { name: 'RFID Smart Cabinet', type: 'rfid', description: 'High-value item tracking' },
  ],
  'central-store': [
    { name: 'Mobile Devices', type: 'mobile', description: 'Warehouse operations' },
    { name: 'Barcode Scanners', type: 'barcode', description: 'Receiving and put-away' },
  ],
  'hospital-pharmacy': [
    { name: 'Barcode Scanning', type: 'barcode', description: 'Medication verification' },
    { name: 'ADM Integration', type: 'automation', description: 'Automated dispensing' },
    { name: 'RFID', type: 'rfid', description: 'Controlled substance tracking' },
  ],
  'pharmacy-ops': [
    { name: 'Voice Picking', type: 'voice', description: 'Hands-free picking' },
    { name: 'RF Scanning', type: 'barcode', description: 'Warehouse operations' },
    { name: 'Automation', type: 'automation', description: 'ASRS, VLM, AutoStore' },
  ],
  'surgical-case-picking': [
    { name: 'Voice Picking', type: 'voice', description: 'Case cart assembly' },
    { name: 'Barcode Verification', type: 'barcode', description: 'Pick confirmation' },
  ],
  'automation-medsurg': [
    { name: 'LUM Pick', type: 'automation', description: 'Light-directed picking' },
    { name: 'VLM / ASRS', type: 'automation', description: 'Vertical lift / automated storage' },
  ],
};
