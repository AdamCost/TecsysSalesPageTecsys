import { useNavigate } from 'react-router-dom';
import { HeartPulse, Syringe, Activity, Pill, Package, PackageOpen } from 'lucide-react';

const capabilities = [
  { id: 'nursing', icon: HeartPulse, label: 'Nursing Units', subArea: 'nursing-units' },
  { id: 'or', icon: Syringe, label: 'Operating Rooms', subArea: 'operating-rooms' },
  { id: 'cath', icon: Activity, label: 'Cath Lab / IR', subArea: 'cath-lab-ir' },
  { id: 'pharmacy', icon: Pill, label: 'Pharmacy', subArea: 'hospital-pharmacy' },
  { id: 'central', icon: Package, label: 'Central Store', subArea: 'central-store' },
  { id: 'receiving', icon: PackageOpen, label: 'Receiving', subArea: 'receiving' },
];

export default function HospitalCapabilityIcons() {
  const navigate = useNavigate();

  return (
    <div className="flex gap-1.5 mt-2">
      {capabilities.map((cap) => {
        const Icon = cap.icon;
        return (
          <div
            key={cap.id}
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/in-hospital/${cap.subArea}`);
            }}
            className="group/cap relative w-7 h-7 bg-slate-100 hover:bg-[#003B5C] rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-110"
          >
            <Icon size={14} className="text-slate-500 group-hover/cap:text-white transition-colors" />

            {/* Tooltip - positioned below to avoid ROI badge overlap */}
            <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover/cap:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
              {cap.label}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 border-4 border-transparent border-b-slate-800"></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
