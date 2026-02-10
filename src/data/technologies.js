export const technologies = {
  'nursing-units': [
    {
      name: 'Mobile & Barcode',
      type: 'barcode',
      description: 'PAR count scanning',
      icon: 'Smartphone',
      strategy: 'periodic',
      whyItMatters: 'Nurses spend 30 seconds per scan vs 5 minutes manual counting. Accuracy jumps from 85% to 99%.'
    },
    {
      name: 'RFID Panel',
      type: 'rfid',
      description: 'Kanban replenishment',
      icon: 'Radio',
      strategy: 'periodic',
      whyItMatters: 'Automatic reorder when bins empty. Zero manual intervention. No stockouts.'
    },
    {
      name: 'RFID Cabinet',
      type: 'rfid',
      description: 'Perpetual inventory',
      icon: 'Archive',
      strategy: 'perpetual',
      whyItMatters: 'Real-time visibility of high-value items. Shrinkage drops 5-8%. No counting.'
    },
  ],
  'operating-rooms': [
    {
      name: 'Touch Screen & Barcode',
      type: 'touchscreen',
      description: 'Unitary capture',
      icon: 'Monitor',
      strategy: 'perpetual',
      whyItMatters: 'Every item scanned = automatic charge capture. No missed revenue. No post-case reconciliation.'
    },
    {
      name: 'RFID Smart Cabinet',
      type: 'rfid',
      description: 'Automated tracking',
      icon: 'HardDrive',
      strategy: 'perpetual',
      whyItMatters: 'High-value implants tracked automatically. Lot/serial captured. Recall-ready in seconds.'
    },
    {
      name: 'Epic Tab Integration',
      type: 'integration',
      description: 'Embedded in EMR',
      icon: 'Layers',
      strategy: 'perpetual',
      whyItMatters: 'Clinicians never leave Epic. Supply data flows to patient record. One workflow.'
    },
  ],
  'cath-lab-ir': [
    {
      name: 'Touch Screen & Barcode',
      type: 'touchscreen',
      description: 'Point-of-use capture',
      icon: 'Monitor',
      strategy: 'perpetual',
      whyItMatters: 'Capture consumption in real-time during procedures. Case costing without clinical burden.'
    },
    {
      name: 'RFID Smart Cabinet',
      type: 'rfid',
      description: 'High-value item tracking',
      icon: 'HardDrive',
      strategy: 'perpetual',
      whyItMatters: 'Stents, catheters, implants tracked with full lot/serial. Expiry alerts prevent waste.'
    },
    {
      name: 'ESL+',
      type: 'esl',
      description: 'Electronic shelf labels',
      icon: 'Tag',
      strategy: 'periodic',
      whyItMatters: 'Dynamic PAR levels. Automatic reorder triggers. Zero paper labels.'
    },
  ],
  'central-store': [
    {
      name: 'Mobile Devices',
      type: 'mobile',
      description: 'Warehouse operations',
      icon: 'Smartphone',
      strategy: 'periodic',
      whyItMatters: 'Workers guided through optimal pick paths. 40% faster than paper-based picking.'
    },
    {
      name: 'Barcode Scanners',
      type: 'barcode',
      description: 'Receiving and put-away',
      icon: 'ScanLine',
      strategy: 'periodic',
      whyItMatters: 'Verify every item at dock. Eliminate receiving errors. DSCSA compliance built-in.'
    },
    {
      name: 'RFID Wand',
      type: 'rfid',
      description: 'Inventory counting',
      icon: 'Wand',
      strategy: 'periodic',
      whyItMatters: 'Count entire shelves in seconds. 95% faster than barcode counting.'
    },
  ],
  'hospital-pharmacy': [
    {
      name: 'Barcode Scanning',
      type: 'barcode',
      description: 'Medication verification',
      icon: 'ScanLine',
      strategy: 'perpetual',
      whyItMatters: 'Five rights verification at every touch. Patient safety with zero workflow disruption.'
    },
    {
      name: 'ADM Integration',
      type: 'automation',
      description: 'Automated dispensing',
      icon: 'Bot',
      strategy: 'perpetual',
      whyItMatters: 'Replenish any ADM from one system. Omnicell, BD, Parata — all unified.'
    },
    {
      name: 'Carousel Integration',
      type: 'automation',
      description: 'High-density storage',
      icon: 'RotateCw',
      strategy: 'perpetual',
      whyItMatters: 'Goods-to-pharmacist picking. 65% space reduction. 50% faster dispensing.'
    },
    {
      name: 'RFID',
      type: 'rfid',
      description: 'Controlled substance tracking',
      icon: 'Shield',
      strategy: 'perpetual',
      whyItMatters: 'Chain of custody for Schedule II-V. Diversion detection. DEA audit-ready.'
    },
    {
      name: 'Automation Robotics',
      type: 'automation',
      description: 'Robotic dispensing',
      icon: 'Bot',
      strategy: 'perpetual',
      whyItMatters: 'ScriptPro, Parata integration. 99.9% accuracy. Free pharmacists for clinical work.'
    },
  ],
  'pharmacy-ops': [
    {
      name: 'Voice Picking',
      type: 'voice',
      description: 'Hands-free picking',
      icon: 'Mic',
      strategy: 'periodic',
      whyItMatters: 'Eyes and hands free. 99.9% accuracy. 25% faster than RF scanning.'
    },
    {
      name: 'RF Scanning',
      type: 'barcode',
      description: 'Warehouse operations',
      icon: 'ScanLine',
      strategy: 'periodic',
      whyItMatters: 'NDC verification at every touch. Wrong drug, wrong strength — caught before it ships.'
    },
    {
      name: 'Automation',
      type: 'automation',
      description: 'ASRS, VLM, AutoStore',
      icon: 'Bot',
      strategy: 'perpetual',
      whyItMatters: 'Goods-to-person technology. 5x storage density. 80% labor reduction on picks.'
    },
  ],
  'surgical-case-picking': [
    {
      name: 'Voice Picking',
      type: 'voice',
      description: 'Case cart assembly',
      icon: 'Mic',
      strategy: 'periodic',
      whyItMatters: 'Build case carts hands-free. Read preference cards aloud. Zero mis-picks.'
    },
    {
      name: 'Barcode Verification',
      type: 'barcode',
      description: 'Pick confirmation',
      icon: 'ScanLine',
      strategy: 'perpetual',
      whyItMatters: 'Every item verified against preference card. No missing supplies in OR.'
    },
  ],
  'automation-medsurg': [
    {
      name: 'LUM Pick',
      type: 'automation',
      description: 'Light-directed picking',
      icon: 'Lightbulb',
      strategy: 'periodic',
      whyItMatters: 'Lights guide picker to exact location. 99.9% accuracy. Training time: 30 minutes.'
    },
    {
      name: 'VLM / ASRS',
      type: 'automation',
      description: 'Vertical lift / automated storage',
      icon: 'Container',
      strategy: 'perpetual',
      whyItMatters: 'Goods come to picker. 85% floor space reduction. 300% throughput increase.'
    },
  ],
  'receiving': [
    {
      name: 'Mobile RF Devices',
      type: 'mobile',
      description: 'Handheld scanning',
      icon: 'Smartphone',
      strategy: 'periodic',
      whyItMatters: 'Scan ASNs, verify quantities, capture lot/serial/expiry at the dock. Receiving errors drop to near zero.'
    },
    {
      name: 'RFID Portal',
      type: 'rfid',
      description: 'Bulk receiving',
      icon: 'Radio',
      strategy: 'perpetual',
      whyItMatters: 'Walk pallets through the portal. Hundreds of items received in seconds. No individual scanning.'
    },
    {
      name: 'ASN Integration',
      type: 'integration',
      description: 'Advance ship notice',
      icon: 'FileText',
      strategy: 'periodic',
      whyItMatters: 'Know what\'s coming before it arrives. Match deliveries to POs instantly. Flag discrepancies at the dock.'
    },
    {
      name: 'Dock Door Sensors',
      type: 'automation',
      description: 'Truck arrival detection',
      icon: 'DoorOpen',
      strategy: 'perpetual',
      whyItMatters: 'Automatic alerts when trucks arrive. Schedule dock appointments. Eliminate truck congestion.'
    },
  ],
};
