import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Plug,
  Database,
  FileText,
  Cloud,
  CheckCircle,
  Building2,
  Pill,
  ShoppingCart,
} from 'lucide-react';

const tabs = [
  { id: 'emr', label: 'EMR/ERP', icon: Database },
  { id: 'edi', label: 'EDI & GHX', icon: FileText },
  { id: 'api', label: 'APIs', icon: Cloud },
  { id: 'hardware', label: 'Hardware', icon: Plug },
];

const emrIntegrations = [
  { system: 'Epic', modules: ['Optime', 'Willow', 'Cadence'], status: 'Certified' },
  { system: 'Cerner', modules: ['SurgiNet', 'PharmNet'], status: 'Certified' },
  { system: 'MEDITECH', modules: ['Materials Management'], status: 'Supported' },
  { system: 'Workday', modules: ['Financials', 'Supply Chain'], status: 'API' },
  { system: 'Oracle Cloud', modules: ['SCM', 'Financials'], status: 'API' },
  { system: 'SAP', modules: ['MM', 'FI'], status: 'Supported' },
];

const ediTransactions = [
  { code: '850', name: 'Purchase Order', direction: 'Outbound' },
  { code: '855', name: 'PO Acknowledgment', direction: 'Inbound' },
  { code: '832', name: 'Price/Sales Catalog', direction: 'Inbound' },
  { code: '856', name: 'Ship Notice', direction: 'Inbound' },
  { code: '810', name: 'Invoice', direction: 'Inbound' },
];

const partners = [
  { name: 'GHX', type: 'Exchange', desc: 'Order routing, catalog management' },
  { name: 'LSPedia', type: 'DSCSA', desc: 'Track and trace compliance' },
  { name: 'Tracelink', type: 'DSCSA', desc: 'Serialization verification' },
  { name: 'QuickSort', type: 'Pricing', desc: 'NDC pricing optimization' },
];

const hardwareIntegrations = [
  { category: 'ADMs', vendors: ['Omnicell', 'BD Pyxis', 'Parata', 'ScriptPro'] },
  { category: 'Automation', vendors: ['AutoStore', 'Dematic', 'Kardex', 'SSI Schaefer'] },
  { category: 'RFID', vendors: ['Impinj', 'Zebra', 'Terso', 'Mobile Aspects'] },
  { category: 'Barcode', vendors: ['Zebra', 'Honeywell', 'Datalogic'] },
];

export default function IntegrationHub() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('emr');

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-slate-600 hover:text-[#003B5C] transition-colors mb-3"
          >
            <ArrowLeft size={18} />
            <span className="text-sm font-medium">Back to Map</span>
          </button>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#0077B6] flex items-center justify-center">
                <Plug size={22} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#003B5C]">Integration Engine</h1>
                <p className="text-sm text-slate-500">Connect Everything</p>
              </div>
            </div>
            <div className="bg-cyan-50 text-cyan-700 px-3 py-1.5 rounded-lg text-sm font-medium">
              Hardware Agnostic
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1 pb-px">
            {tabs.map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-[#0077B6] text-[#0077B6]'
                      : 'border-transparent text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <TabIcon size={16} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          {activeTab === 'emr' && (
            <motion.div
              key="emr"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#0077B6] to-[#003B5C] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">EMR & ERP Connectivity</h3>
                <p className="text-cyan-100">
                  Pre-built integrations with major healthcare IT platforms.
                  Production-tested, not custom builds.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {emrIntegrations.map((integration, index) => (
                  <motion.div
                    key={integration.system}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold text-[#003B5C]">{integration.system}</p>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        integration.status === 'Certified' ? 'bg-green-100 text-green-700' :
                        integration.status === 'API' ? 'bg-blue-100 text-blue-700' :
                        'bg-slate-100 text-slate-600'
                      }`}>
                        {integration.status}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500">{integration.modules.join(', ')}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'edi' && (
            <motion.div
              key="edi"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#2D9C4A] to-[#1e7a35] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">EDI & Partner Network</h3>
                <p className="text-green-100">
                  Full EDI transaction support. GHX connectivity.
                  DSCSA compliance partners.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200">
                  <div className="px-4 py-3 border-b border-slate-200">
                    <h4 className="font-semibold text-[#003B5C]">EDI Transactions</h4>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {ediTransactions.map((txn) => (
                      <div key={txn.code} className="px-4 py-3 flex items-center justify-between">
                        <div>
                          <span className="font-mono text-[#003B5C] font-bold">{txn.code}</span>
                          <span className="text-slate-600 ml-2">{txn.name}</span>
                        </div>
                        <span className="text-xs text-slate-500">{txn.direction}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-200">
                  <div className="px-4 py-3 border-b border-slate-200">
                    <h4 className="font-semibold text-[#003B5C]">Partner Integrations</h4>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {partners.map((partner) => (
                      <div key={partner.name} className="px-4 py-3">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-medium text-[#003B5C]">{partner.name}</p>
                          <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">
                            {partner.type}
                          </span>
                        </div>
                        <p className="text-sm text-slate-500">{partner.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'api' && (
            <motion.div
              key="api"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#7C3AED] to-[#5b21b6] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Modern API Connectivity</h3>
                <p className="text-purple-100">
                  RESTful APIs for Workday, Oracle, and custom integrations.
                  Half-pipe API capability for flexible data exchange.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { name: 'REST APIs', desc: 'Standard HTTP endpoints' },
                  { name: 'Webhooks', desc: 'Real-time event notifications' },
                  { name: 'Half-Pipe', desc: 'Flexible data exchange patterns' },
                ].map((api) => (
                  <div key={api.name} className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
                    <Cloud size={24} className="text-[#7C3AED] mx-auto mb-2" />
                    <p className="font-semibold text-[#003B5C]">{api.name}</p>
                    <p className="text-sm text-slate-500">{api.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'hardware' && (
            <motion.div
              key="hardware"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#003B5C] to-[#003B5C] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Hardware Agnostic</h3>
                <p className="text-blue-100">
                  Works with whatever you have. Not locked into any vendor's ecosystem.
                  ADMs, automation, RFID, barcode - all supported.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {hardwareIntegrations.map((category, index) => (
                  <motion.div
                    key={category.category}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                  >
                    <p className="font-semibold text-[#003B5C] mb-2">{category.category}</p>
                    <div className="flex flex-wrap gap-2">
                      {category.vendors.map((vendor) => (
                        <span key={vendor} className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600">
                          {vendor}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
