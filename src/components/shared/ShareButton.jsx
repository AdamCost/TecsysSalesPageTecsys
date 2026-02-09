import { useState } from 'react';
import { Share2, Check } from 'lucide-react';

export default function ShareButton() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy URL:', err);
    }
  };

  return (
    <button
      onClick={handleShare}
      className="flex items-center gap-2 px-3 py-2 bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 transition-colors text-white text-sm"
    >
      {copied ? <><Check size={16} className="text-green-400" /><span>Copied!</span></> : <><Share2 size={16} /><span>Share</span></>}
    </button>
  );
}
