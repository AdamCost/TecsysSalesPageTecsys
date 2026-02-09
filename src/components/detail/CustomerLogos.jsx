import { Building2 } from 'lucide-react';
import { customers } from '../../data/customers';

export default function CustomerLogos({ areaId, territoryId }) {
  const areaCustomers = customers[areaId] || customers[territoryId] || [];
  if (areaCustomers.length === 0) return null;

  return (
    <div className="bg-slate-50 rounded-xl p-4">
      <h4 className="text-sm font-medium text-slate-500 mb-3">Reference Customers</h4>
      <div className="flex flex-wrap gap-2">
        {areaCustomers.map((customer, index) => (
          <div key={index} className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-slate-200">
            <Building2 size={14} className="text-slate-400" />
            <span className="text-sm text-slate-700">{customer}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
