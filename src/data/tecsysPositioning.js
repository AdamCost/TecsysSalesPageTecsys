// Educational positioning data - NOT competitive, but educational
// "You know Epic..." - What clinical users are familiar with
// "They handle..." - What that system does
// "We handle..." - What supply chain management means
// "How we work together..." - Integration story

export const tecsysPositioning = {
  'cath-lab-ir': {
    youKnow: 'Your EMR (Epic, Cerner, MEDITECH, Allscripts)',
    systemLabel: 'EMR',
    theyHandle: 'Patient documentation, procedure charting, billing codes',
    weHandle: 'Making sure the supplies are there, tracked, and reordered automatically',
    howWeWorkTogether: 'Tecsys runs as a tab inside Epic - clinicians scan items during the case, data flows to both systems',
    byPersona: {
      'clinical': {
        headline: 'You focus on the patient. We focus on the supplies.',
        points: [
          'No more hunting for items before a case',
          'Scan once - lot/serial captured automatically',
          'Know what expires before it becomes a problem'
        ]
      },
      'cfo': {
        headline: 'Know the true cost of every procedure.',
        points: [
          'Automatic charge capture - no missed revenue',
          'Real-time case costing from actual consumption',
          'Consignment tracking so you know what you own vs vendor-owned'
        ]
      },
      'it': {
        headline: 'One integration point. Works with your existing EMR.',
        points: [
          'Embedded tab in Epic - no new windows',
          'Bi-directional data flow with EMR',
          'Hardware agnostic - works with any cabinets/scanners'
        ]
      },
      'supply-chain': {
        headline: 'Full visibility into high-value device inventory.',
        points: [
          'Real-time tracking of stents, pacemakers, ICDs',
          'Automatic reordering based on consumption',
          'Expiry management with FEFO logic'
        ]
      },
      'pharmacy': {
        headline: 'Controlled substance and specialty med tracking.',
        points: [
          'Temperature monitoring for cold-chain items',
          'Diversion detection for controlled substances',
          'Integration with your pharmacy system'
        ]
      }
    }
  },
  'operating-rooms': {
    youKnow: 'Your EMR (Epic Optime, Cerner SurgiNet, MEDITECH)',
    systemLabel: 'EMR',
    theyHandle: 'Case scheduling, surgical documentation, OR records',
    weHandle: 'Case carts, preference cards, supply availability, charge capture',
    howWeWorkTogether: 'Tecsys embeds as a tab inside Epic Optime - surgeons and nurses see supplies in the same system they document in',
    byPersona: {
      'clinical': {
        headline: 'Case carts built right. Every time.',
        points: [
          'Preference cards drive accurate picks',
          'No running around before procedures',
          'Supplies verified before the case starts'
        ]
      },
      'cfo': {
        headline: 'Stop leaving revenue on the table.',
        points: [
          '99%+ charge capture - no missed billables',
          'True cost-per-case from actual consumption',
          'Preference card optimization reduces waste'
        ]
      },
      'it': {
        headline: 'One tab in Epic. Not another system to manage.',
        points: [
          'Embedded in Epic Optime workflow',
          'No duplicate data entry',
          'Automatic data sync both directions'
        ]
      },
      'supply-chain': {
        headline: 'Never cancel a case for supplies.',
        points: [
          'Real-time inventory tied to surgical schedule',
          'Centralized or local case picking workflows',
          'Preference card management and standardization'
        ]
      },
      'pharmacy': {
        headline: 'Track every med used in surgery.',
        points: [
          'Automated capture of surgical meds',
          'Controlled substance documentation',
          'Integration with anesthesia workflow'
        ]
      }
    }
  },
  'hospital-pharmacy': {
    youKnow: 'BD Pyxis / Omnicell / Epic Willow',
    systemLabel: 'ADM',
    theyHandle: 'Medication dispensing, clinical pharmacy, drug verification',
    weHandle: 'Replenishment orchestration across ALL ADM vendors from one system',
    howWeWorkTogether: 'Tecsys sits above your ADMs and PIMS - we tell them what to stock, they handle dispensing',
    whyTecsys: [
      'Purpose-built for healthcare pharmacy workflows - not retrofitted from retail',
      'Deep 340B expertise with GPO prohibition tracking built in from day one',
      'Works with ANY ADM vendor - BD, Omnicell, Parata - you choose, we connect'
    ],
    byPersona: {
      'pharmacy': {
        headline: 'One system to manage all your ADMs.',
        points: [
          'Replenish Pyxis, Omnicell, Parata from one workflow',
          'Not locked into one vendor\'s ecosystem',
          '340B compliance with GPO prohibition tracking'
        ]
      },
      'clinical': {
        headline: 'Meds are there when nurses need them.',
        points: [
          'ADMs restocked before they run out',
          'No more phone calls to pharmacy',
          'Satellite pharmacies included in the network'
        ]
      },
      'cfo': {
        headline: 'Reduce pharmacy inventory 25-40%.',
        points: [
          'Demand-driven replenishment, not guessing',
          '340B optimization maximizes discounts',
          'Shrinkage reduction through tracking'
        ]
      },
      'it': {
        headline: 'Works with whatever ADMs you have.',
        points: [
          'Connects BD, Omnicell, Parata, ScriptPro',
          'One integration layer, not multiple',
          'DSCSA compliance built in'
        ]
      },
      'supply-chain': {
        headline: 'Centralize purchasing, decentralize dispensing.',
        points: [
          'Demand consolidation across all facilities',
          'Centralized 340B management',
          'Real-time visibility into all pharmacy inventory'
        ]
      }
    }
  },
  'nursing-units': {
    youKnow: 'Your EMR for patient care (Epic, Cerner, MEDITECH, Allscripts)',
    systemLabel: 'EMR',
    theyHandle: 'Patient documentation, medication administration, nursing workflows',
    weHandle: 'Automatic replenishment so supplies are on the shelf when you need them',
    howWeWorkTogether: 'Nurses interact minimally - scan and go, or don\'t interact at all with RFID cabinets',
    whyTecsys: [
      'Healthcare-specific replenishment logic that understands clinical demand patterns',
      '25+ years supporting nursing units in health systems across North America'
    ],
    byPersona: {
      'clinical': {
        headline: 'Supplies on the shelf. Every shift.',
        points: [
          'Automated replenishment - no more counting',
          'No hoarding because the system is reliable',
          'More time for patients, less for supplies'
        ]
      },
      'cfo': {
        headline: 'Recover 10% of clinical labor time.',
        points: [
          'Remove supply tasks from nurses',
          'Reduce inventory investment on units',
          'Eliminate shrinkage through tracking'
        ]
      },
      'it': {
        headline: 'Hardware agnostic - flexible by department.',
        points: [
          'Mix of cabinets, mobile, RFID, barcode',
          'Same workflow, different hardware options',
          'Integrates with EMR for charge capture'
        ]
      },
      'supply-chain': {
        headline: 'Demand signal from every point of use.',
        points: [
          'PAR management with automated reorder',
          'Kanban and RFID-driven replenishment',
          'Consolidated demand feeds back to warehouse'
        ]
      },
      'pharmacy': {
        headline: 'Track everything, not just meds.',
        points: [
          'Medical supplies tracked alongside medications',
          'Unified visibility across the unit',
          'Integration with pharmacy for med-supply coordination'
        ]
      }
    }
  },
  'central-store': {
    youKnow: 'Spreadsheets, basic WMS, or ERP modules',
    systemLabel: 'WMS',
    theyHandle: 'Basic inventory counts, manual receiving',
    weHandle: 'Healthcare-specific warehouse operations with clinical demand integration',
    howWeWorkTogether: 'Tecsys replaces your WMS with one built for healthcare - connects upstream to suppliers and downstream to clinical areas',
    whyTecsys: [
      'Purpose-built WMS for healthcare - understands sterile processing, lot tracking, expiry management',
      'Connects clinical demand signals directly to warehouse operations',
      'Proven at scale in the largest health system distribution centers in North America'
    ],
    byPersona: {
      'supply-chain': {
        headline: 'A WMS built for healthcare, not retrofitted.',
        points: [
          'Receiving, put-away, picking optimized for hospital flow',
          'Demand signals from clinical areas drive replenishment',
          'Visibility across all storage locations'
        ]
      },
      'clinical': {
        headline: 'Reliable supply to every unit.',
        points: [
          'Consistent delivery schedules',
          'Right products in right quantities',
          'Emergency orders handled quickly'
        ]
      },
      'cfo': {
        headline: 'Reduce inventory while improving availability.',
        points: [
          'Optimal stock levels based on actual demand',
          'Less capital tied up in inventory',
          'Fewer expedited orders'
        ]
      },
      'it': {
        headline: 'Replace point solutions with one platform.',
        points: [
          'Single system for all supply chain operations',
          'Fewer interfaces to maintain',
          'Standard APIs for ERP connection'
        ]
      },
      'pharmacy': {
        headline: 'Pharmacy supplies managed alongside med-surg.',
        points: [
          'Unified receiving for all products',
          'DSCSA verification at the dock',
          'Temperature monitoring for cold chain'
        ]
      }
    }
  },
  'csc': {
    youKnow: 'Third-party distributors (McKesson, Cardinal, Medline)',
    systemLabel: '3PL',
    theyHandle: 'Product distribution, some value-added services',
    weHandle: 'Self-distribution with complete control - your warehouse, your rules, your margins',
    howWeWorkTogether: 'Tecsys powers your CSC operations - from receiving to case picking to delivery tracking',
    whyTecsys: [
      '80% of self-distributing health systems run on Tecsys - we wrote the playbook',
      'End-to-end platform: WMS, automation, 340B, delivery tracking - one vendor, one throat to choke',
      'Healthcare operations expertise from 100+ CSC implementations'
    ],
    byPersona: {
      'supply-chain': {
        headline: 'Take control of your supply chain.',
        points: [
          'Self-distribution with 80% market share in health systems',
          'Med-surg, case carts, pharmacy, homecare - all in one',
          'Scalable path from basic to fully automated'
        ]
      },
      'cfo': {
        headline: '6-12% savings on managed items.',
        points: [
          'Eliminate distributor markups',
          'Monetize your data with manufacturer partnerships',
          'Better contract leverage with consolidated purchasing'
        ]
      },
      'clinical': {
        headline: 'Supplies tailored to your clinical needs.',
        points: [
          'Case carts built exactly to preference cards',
          'Custom packs for specific procedures',
          'Hospital-at-home supply chain ready'
        ]
      },
      'it': {
        headline: 'One platform for the entire CSC.',
        points: [
          'WMS, WCS, demand planning, TMS in one system',
          'Integration with all automation vendors',
          'EDI with all major suppliers'
        ]
      },
      'pharmacy': {
        headline: 'Centralize 80-90% of pharmacy logistics.',
        points: [
          'Compounding, repackaging, kitting in one location',
          'Hospitals focus on dispensing, not warehousing',
          '340B compliance managed centrally'
        ]
      }
    }
  },
  'delivery': {
    youKnow: 'Paper logs, basic GPS, courier apps',
    systemLabel: 'GPS',
    theyHandle: 'Basic delivery tracking, route records',
    weHandle: 'Full transportation management - route optimization, proof of delivery, real-time visibility',
    howWeWorkTogether: 'Tecsys TMS connects to the warehouse - orders picked flow directly to delivery scheduling',
    whyTecsys: [
      'TMS built into the same platform as your warehouse - no integration headaches',
      'Healthcare delivery expertise: cold chain, controlled substances, chain of custody'
    ],
    byPersona: {
      'supply-chain': {
        headline: 'Manage your fleet, not just track it.',
        points: [
          'Route optimization reduces miles and time',
          'Driver management and scheduling',
          'Track anything that moves - supplies, mail, equipment'
        ]
      },
      'cfo': {
        headline: '3-7% savings on fleet costs.',
        points: [
          'Consolidated shipments reduce trips',
          'Optimized routes cut fuel costs',
          'Labor efficiency through better scheduling'
        ]
      },
      'clinical': {
        headline: 'Know when supplies arrive.',
        points: [
          'Real-time delivery visibility',
          'Proof of delivery with signatures',
          'Stat deliveries tracked end-to-end'
        ]
      },
      'it': {
        headline: 'TMS integrated with your supply chain.',
        points: [
          'Not a separate system - built into the platform',
          'Driver mobile apps included',
          'Real-time tracking APIs'
        ]
      },
      'pharmacy': {
        headline: 'Cold chain and controlled substance tracking.',
        points: [
          'Temperature monitoring during transport',
          'Chain of custody for controlled substances',
          'Proof of delivery for compliance'
        ]
      }
    }
  }
};

export default tecsysPositioning;
