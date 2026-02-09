import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumb({ items }) {
  return (
    <nav className="flex items-center gap-2 text-sm text-slate-600 mb-6">
      <Link to="/" className="hover:text-[#d32f2f] flex items-center gap-1">
        <Home size={16} />
        <span>Map</span>
      </Link>
      {items.map((item, index) => (
        <span key={index} className="flex items-center gap-2">
          <ChevronRight size={16} className="text-slate-400" />
          {item.href ? (
            <Link to={item.href} className="hover:text-[#d32f2f]">{item.label}</Link>
          ) : (
            <span className="text-slate-900 font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
