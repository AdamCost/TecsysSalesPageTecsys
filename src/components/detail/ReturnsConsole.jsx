import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  RotateCcw,
  Package,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Minus,
  Plus,
  RefreshCw,
  Lightbulb,
  ArrowRight,
  BarChart3,
} from 'lucide-react';

// Sample return data from a completed case
const returnedItems = [
  { id: 1, name: 'Suture 2-0 Vicryl', picked: 3, used: 1, returned: 2, status: 'returned' },
  { id: 2, name: 'Surgical Sponge Pack', picked: 2, used: 2, returned: 0, status: 'used' },
  { id: 3, name: 'Hemostatic Agent', picked: 2, used: 1, returned: 1, status: 'returned' },
  { id: 4, name: 'Irrigation Solution 1L', picked: 3, used: 2, returned: 1, status: 'returned' },
  { id: 5, name: 'Bone Wax', picked: 2, used: 0, returned: 2, status: 'unused', waste: true },
  { id: 6, name: 'Drain Kit', picked: 1, used: 1, returned: 0, status: 'used' },
];

// Preference card optimization recommendations
const recommendations = [
  {
    id: 1,
    type: 'remove',
    item: 'Bone Wax',
    reason: 'Unused in 85% of TKR cases for Dr. Martinez',
    impact: 'Save $24/case, reduce cart weight',
    confidence: 'high',
  },
  {
    id: 2,
    type: 'reduce',
    item: 'Suture 2-0 Vicryl',
    currentQty: 3,
    recommendedQty: 2,
    reason: 'Average usage is 1.2 units across 47 cases',
    impact: 'Reduce waste, save $15/case',
    confidence: 'high',
  },
  {
    id: 3,
    type: 'reduce',
    item: 'Hemostatic Agent',
    currentQty: 2,
    recommendedQty: 1,
    reason: 'Second unit used only 20% of time',
    impact: 'Save $45/case average',
    confidence: 'medium',
  },
  {
    id: 4,
    type: 'add',
    item: 'Extra Irrigation Solution',
    reason: 'Added during case 40% of time',
    impact: 'Reduce OR delays',
    confidence: 'medium',
  },
];

// Usage patterns over time
const usagePatterns = [
  { item: 'Bone Wax', usageRate: 15, trend: 'decreasing' },
  { item: 'Suture 2-0 Vicryl (qty 3)', usageRate: 40, trend: 'stable' },
  { item: 'Hemostatic Agent (qty 2)', usageRate: 60, trend: 'stable' },
  { item: 'Irrigation Solution', usageRate: 95, trend: 'increasing' },
];

const optimizationImpact = {
  pickTimeReduction: '4 items',
  wasteReduction: '$1,240/month',
  cartWeightReduction: '12%',
  casesAnalyzed: 47,
};

export default function ReturnsConsole() {
  const navigate = useNavigate();
  const [selectedRecommendation, setSelectedRecommendation] = useState(null);

  const totalPicked = returnedItems.reduce((sum, item) => sum + item.picked, 0);
  const totalUsed = returnedItems.reduce((sum, item) => sum + item.used, 0);
  const totalReturned = returnedItems.reduce((sum, item) => sum + item.returned, 0);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate('/in-hospital/operating-rooms')}
            className="flex items-center gap-2 text-slate-600 hover:text-[#003B5C] transition-colors mb-3"
          >
            <ArrowLeft size={18} />
            <span className="text-sm font-medium">Back to Operating Rooms</span>
          </button>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#F59E0B] flex items-center justify-center">
                <RotateCcw size={22} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#003B5C]">Returns & Optimization</h1>
                <p className="text-sm text-slate-500">Preference Card Intelligence</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-4 gap-4 mb-6"
        >
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
            <p className="text-3xl font-bold text-[#003B5C]">{totalPicked}</p>
            <p className="text-sm text-slate-500">Items Picked</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
            <p className="text-3xl font-bold text-[#2D9C4A]">{totalUsed}</p>
            <p className="text-sm text-slate-500">Items Used</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
            <p className="text-3xl font-bold text-[#F59E0B]">{totalReturned}</p>
            <p className="text-sm text-slate-500">Items Returned</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
            <p className="text-3xl font-bold text-[#003B5C]">{Math.round((totalUsed / totalPicked) * 100)}%</p>
            <p className="text-sm text-slate-500">Utilization Rate</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Return Processing */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-slate-200"
          >
            <div className="px-4 py-3 border-b border-slate-200">
              <h3 className="font-semibold text-[#003B5C] flex items-center gap-2">
                <Package size={18} className="text-[#F59E0B]" />
                Case Returns - TKR Dr. Martinez
              </h3>
            </div>
            <div className="divide-y divide-slate-100">
              {returnedItems.map((item) => (
                <div key={item.id} className="px-4 py-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-[#003B5C]">{item.name}</p>
                      <div className="flex items-center gap-4 mt-1 text-xs">
                        <span className="text-slate-500">Picked: {item.picked}</span>
                        <span className="text-green-600">Used: {item.used}</span>
                        <span className={item.returned > 0 ? 'text-amber-600' : 'text-slate-400'}>
                          Returned: {item.returned}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.waste && (
                        <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full">
                          Waste Risk
                        </span>
                      )}
                      {item.status === 'used' && (
                        <CheckCircle size={18} className="text-green-600" />
                      )}
                      {item.status === 'returned' && (
                        <RefreshCw size={18} className="text-amber-500" />
                      )}
                      {item.status === 'unused' && (
                        <AlertCircle size={18} className="text-red-500" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Preference Card Recommendations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-sm border border-slate-200"
          >
            <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-semibold text-[#003B5C] flex items-center gap-2">
                <Lightbulb size={18} className="text-[#F59E0B]" />
                Preference Card Recommendations
              </h3>
              <span className="text-xs text-slate-500">Based on {optimizationImpact.casesAnalyzed} cases</span>
            </div>
            <div className="divide-y divide-slate-100">
              {recommendations.map((rec) => (
                <motion.div
                  key={rec.id}
                  className={`px-4 py-3 cursor-pointer transition-colors ${
                    selectedRecommendation === rec.id ? 'bg-[#E8F4F8]' : 'hover:bg-slate-50'
                  }`}
                  onClick={() => setSelectedRecommendation(selectedRecommendation === rec.id ? null : rec.id)}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        rec.type === 'remove'
                          ? 'bg-red-100'
                          : rec.type === 'reduce'
                          ? 'bg-amber-100'
                          : 'bg-green-100'
                      }`}
                    >
                      {rec.type === 'remove' && <Minus size={16} className="text-red-600" />}
                      {rec.type === 'reduce' && <TrendingUp size={16} className="text-amber-600 rotate-180" />}
                      {rec.type === 'add' && <Plus size={16} className="text-green-600" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-[#003B5C]">
                          {rec.type === 'remove' && 'Remove: '}
                          {rec.type === 'reduce' && `Reduce: `}
                          {rec.type === 'add' && 'Add: '}
                          {rec.item}
                        </p>
                        {rec.type === 'reduce' && (
                          <span className="text-xs text-slate-500">
                            ({rec.currentQty} → {rec.recommendedQty})
                          </span>
                        )}
                        <span
                          className={`text-xs px-1.5 py-0.5 rounded ${
                            rec.confidence === 'high'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          {rec.confidence}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">{rec.reason}</p>
                      {selectedRecommendation === rec.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="mt-2 pt-2 border-t border-slate-200"
                        >
                          <p className="text-xs text-[#003B5C] font-medium">Impact: {rec.impact}</p>
                          <div className="flex gap-2 mt-2">
                            <button className="text-xs px-3 py-1.5 rounded bg-[#003B5C] text-white hover:bg-[#b71c1c] transition-colors">
                              Apply Change
                            </button>
                            <button className="text-xs px-3 py-1.5 rounded border border-slate-300 text-slate-600 hover:bg-slate-50 transition-colors">
                              Dismiss
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Usage Patterns */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl shadow-sm border border-slate-200"
          >
            <div className="px-4 py-3 border-b border-slate-200">
              <h3 className="font-semibold text-[#003B5C] flex items-center gap-2">
                <BarChart3 size={18} className="text-[#003B5C]" />
                Usage Patterns - TKR Preference Cards
              </h3>
            </div>
            <div className="p-4 space-y-4">
              {usagePatterns.map((pattern, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-[#003B5C]">{pattern.item}</span>
                    <span className="text-xs text-slate-500">{pattern.usageRate}% usage rate</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${
                        pattern.usageRate > 80
                          ? 'bg-green-500'
                          : pattern.usageRate > 50
                          ? 'bg-amber-500'
                          : 'bg-red-500'
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${pattern.usageRate}%` }}
                      transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    />
                  </div>
                </div>
              ))}
              <div className="flex items-center justify-center gap-6 pt-4 border-t border-slate-100 text-xs text-slate-500">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                  <span>&gt;80% Used</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-amber-500 rounded-full" />
                  <span>50-80% Used</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <span>&lt;50% Used</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Optimization Impact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
          >
            <h3 className="font-semibold text-[#003B5C] mb-4 flex items-center gap-2">
              <TrendingUp size={18} className="text-[#2D9C4A]" />
              Optimization Impact
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-green-50 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-[#2D9C4A]">{optimizationImpact.pickTimeReduction}</p>
                <p className="text-xs text-slate-600">Fewer items to pick</p>
              </div>
              <div className="bg-green-50 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-[#2D9C4A]">{optimizationImpact.wasteReduction}</p>
                <p className="text-xs text-slate-600">Waste reduction</p>
              </div>
              <div className="bg-green-50 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-[#2D9C4A]">{optimizationImpact.cartWeightReduction}</p>
                <p className="text-xs text-slate-600">Cart weight reduced</p>
              </div>
              <div className="bg-blue-50 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-[#003B5C]">{optimizationImpact.casesAnalyzed}</p>
                <p className="text-xs text-slate-600">Cases analyzed</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full Circle Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6 bg-gradient-to-r from-[#003B5C] to-[#003B5C] rounded-xl p-6 text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                <RefreshCw size={20} />
                The Full Circle: Pick → Use → Return → Optimize
              </h3>
              <p className="text-blue-100 text-sm max-w-2xl">
                Every case makes the next case better. Returns data feeds back into preference card optimization,
                reducing waste, speeding up picks, and ensuring the right items are on the cart every time.
              </p>
            </div>
            <button
              onClick={() => navigate('/in-hospital/operating-rooms')}
              className="flex items-center gap-2 bg-white text-[#003B5C] px-4 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors"
            >
              View OR Value Props
              <ArrowRight size={16} />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
