import * as Icons from 'lucide-react';

export default function CrossCuttingBar({ layers }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#003B5C] text-white py-4 px-6 z-10">
      <div className="max-w-6xl mx-auto flex justify-around items-center">
        {layers.map((layer) => {
          const Icon = Icons[layer.icon];
          return (
            <div key={layer.id} className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-white/10 cursor-pointer transition-colors group">
              {Icon && <Icon size={20} className="text-[#00B4D8]" />}
              <div>
                <h4 className="font-medium">{layer.name}</h4>
                <p className="text-xs text-white/70 hidden group-hover:block max-w-48">{layer.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
