import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-160px)] flex items-center justify-center bg-slate-50">
      <div className="text-center px-6">
        <h1 className="text-6xl font-bold text-[#003B5C] mb-4">404</h1>
        <p className="text-xl text-slate-600 mb-8">Page not found</p>
        <div className="flex gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#003B5C] text-white rounded-lg hover:bg-[#003B5C] transition-colors"
          >
            <Home size={20} />
            Back to Map
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 px-6 py-3 border border-[#003B5C] text-[#003B5C] rounded-lg hover:bg-slate-100 transition-colors"
          >
            <ArrowLeft size={20} />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
