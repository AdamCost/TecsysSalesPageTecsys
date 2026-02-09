import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { useValueProps } from '../../hooks/useValueProps';
import { technologies } from '../../data/technologies';
import { customers } from '../../data/customers';

export default function SubAreaCard({ subArea, territoryId }) {
  const navigate = useNavigate();
  const valueProps = useValueProps(subArea.id);
  const topValueProp = valueProps[0]?.statement || 'View details';
  const areaTech = technologies[subArea.id] || [];
  const areaCustomers = customers[subArea.id] || customers[territoryId] || [];
  const Icon = Icons[subArea.icon];

  return (
    <div
      onClick={() => navigate(`/${territoryId}/${subArea.id}`)}
      className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 cursor-pointer hover:shadow-lg hover:border-[#0077B6] transition-all duration-200 group"
    >
      <div className="flex items-start gap-3 mb-3">
        {Icon && (
          <div className="w-10 h-10 rounded-lg bg-[#E8F4F8] flex items-center justify-center group-hover:bg-[#0077B6] transition-colors">
            <Icon size={20} className="text-[#003B5C] group-hover:text-white transition-colors" />
          </div>
        )}
        <div>
          <h3 className="font-semibold text-[#003B5C]">{subArea.name}</h3>
          <p className="text-sm text-slate-500">{subArea.description}</p>
        </div>
      </div>
      <div className="text-sm text-[#0077B6] font-medium mb-3 line-clamp-2">"{topValueProp}"</div>
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>{areaTech.length} technologies</span>
        <span>{areaCustomers.length} customers</span>
      </div>
    </div>
  );
}
