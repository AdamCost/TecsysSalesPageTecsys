import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';

export default function CrossCuttingBar({ layers }) {
  const [activeLayer, setActiveLayer] = useState(null);
  const navigate = useNavigate();

  const handleClick = (layer) => {
    setActiveLayer(activeLayer === layer.id ? null : layer.id);
    // Navigate to hub if available
    if (layer.id === 'demand-planning') navigate('/demand-planning');
    else if (layer.id === 'analytics') navigate('/analytics');
    else if (layer.id === 'integration') navigate('/integration');
    else if (layer.id === 'professional-services') navigate('/professional-services');
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#212121] text-white py-4 px-6 z-10">
      <div className="max-w-6xl mx-auto flex justify-around items-center">
        {layers.map((layer) => {
          const Icon = Icons[layer.icon];
          const isActive = activeLayer === layer.id;
          return (
            <button
              key={layer.id}
              onClick={() => handleClick(layer)}
              aria-label={`${layer.name}: ${layer.description}`}
              className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-white/10 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-400 cursor-pointer transition-colors group"
            >
              {Icon && <Icon size={20} className="text-[#00B4D8]" />}
              <div className="text-left">
                <h4 className="font-medium">{layer.name}</h4>
                <p className={`text-xs text-white/70 max-w-48 transition-all ${isActive ? 'block' : 'hidden group-hover:block'}`}>
                  {layer.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
