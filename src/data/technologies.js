export const technologies = {
  'nursing-units': [
    {
      name: 'Mobile & Barcode',
      type: 'barcode',
      description: 'PAR count scanning',
      icon: 'Smartphone',
      whyItMatters: 'Nurses spend 30 seconds per scan vs 5 minutes manual counting. Accuracy jumps from 85% to 99%.'
    },
    {
      name: 'RFID Panel',
      type: 'rfid',
      description: 'Kanban replenishment',
      icon: 'Radio',
      whyItMatters: 'Automatic reorder when bins empty. Zero manual intervention. No stockouts.'
    },
    {
      name: 'RFID Cabinet',
      type: 'rfid',
      description: 'Perpetual inventory',
      icon: 'Archive',
      whyItMatters: 'Real-time visibility of high-value items. Shrinkage drops 5-8%. No counting.'
    },
  ],
  'operating-rooms': [
    {
      name: 'Touch Screen & Barcode',
      type: 'touchscreen',
      description: 'Unitary capture',
      icon: 'Monitor',
      whyItMatters: 'Every item scanned = automatic charge capture. No missed revenue. No post-case reconciliation.'
    },
    {
      name: 'RFID Smart Cabinet',
      type: 'rfid',
      description: 'Automated tracking',
      icon: 'HardDrive',
      whyItMatters: 'High-value implants tracked automatically. Lot/serial captured. Recall-ready in seconds.'
    },
    {
      name: 'Epic Tab Integration',
      type: 'integration',
      description: 'Embedded in EMR',
      icon: 'Layers',
      whyItMatters: 'Clinicians never leave Epic. Supply data flows to patient record. One workflow.'
    },
  ],
  'cath-lab-ir': [
    {
      name: 'Touch Screen & Barcode',
      type: 'touchscreen',
      description: 'Point-of-use capture',
      icon: 'Monitor',
      whyItMatters: 'Capture consumption in real-time during procedures. Case costing without clinical burden.'
    },
    {
      name: 'RFID Smart Cabinet',
      type: 'rfid',
      description: 'High-value item tracking',
      icon: 'HardDrive',
      whyItMatters: 'Stents, catheters, implants tracked with full lot/serial. Expiry alerts prevent waste.'
    },
  ],
  'central-store': [
    {
      name: 'Mobile Devices',
      type: 'mobile',
      description: 'Warehouse operations',
      icon: 'Smartphone',
      whyItMatters: 'Workers guided through optimal pick paths. 40% faster than paper-based picking.'
    },
    {
      name: 'Barcode Scanners',
      type: 'barcode',
      description: 'Receiving and put-away',
      icon: 'ScanLine',
      whyItMatters: 'Verify every item at dock. Eliminate receiving errors. DSCSA compliance built-in.'
    },
  ],
  'hospital-pharmacy': [
    {
      name: 'Barcode Scanning',
      type: 'barcode',
      description: 'Medication verification',
      icon: 'ScanLine',
      whyItMatters: 'Five rights verification at every touch. Patient safety with zero workflow disruption.'
    },
    {
      name: 'ADM Integration',
      type: 'automation',
      description: 'Automated dispensing',
      icon: 'Bot',
      whyItMatters: 'Replenish any ADM from one system. Omnicell, BD, Parata — all unified.'
    },
    {
      name: 'RFID',
      type: 'rfid',
      description: 'Controlled substance tracking',
      icon: 'Shield',
      whyItMatters: 'Chain of custody for Schedule II-V. Diversion detection. DEA audit-ready.'
    },
  ],
  'pharmacy-ops': [
    {
      name: 'Voice Picking',
      type: 'voice',
      description: 'Hands-free picking',
      icon: 'Mic',
      whyItMatters: 'Eyes and hands free. 99.9% accuracy. 25% faster than RF scanning.'
    },
    {
      name: 'RF Scanning',
      type: 'barcode',
      description: 'Warehouse operations',
      icon: 'ScanLine',
      whyItMatters: 'NDC verification at every touch. Wrong drug, wrong strength — caught before it ships.'
    },
    {
      name: 'Automation',
      type: 'automation',
      description: 'ASRS, VLM, AutoStore',
      icon: 'Bot',
      whyItMatters: 'Goods-to-person technology. 5x storage density. 80% labor reduction on picks.'
    },
  ],
  'surgical-case-picking': [
    {
      name: 'Voice Picking',
      type: 'voice',
      description: 'Case cart assembly',
      icon: 'Mic',
      whyItMatters: 'Build case carts hands-free. Read preference cards aloud. Zero mis-picks.'
    },
    {
      name: 'Barcode Verification',
      type: 'barcode',
      description: 'Pick confirmation',
      icon: 'ScanLine',
      whyItMatters: 'Every item verified against preference card. No missing supplies in OR.'
    },
  ],
  'automation-medsurg': [
    {
      name: 'LUM Pick',
      type: 'automation',
      description: 'Light-directed picking',
      icon: 'Lightbulb',
      whyItMatters: 'Lights guide picker to exact location. 99.9% accuracy. Training time: 30 minutes.'
    },
    {
      name: 'VLM / ASRS',
      type: 'automation',
      description: 'Vertical lift / automated storage',
      icon: 'Container',
      whyItMatters: 'Goods come to picker. 85% floor space reduction. 300% throughput increase.'
    },
  ],
};
