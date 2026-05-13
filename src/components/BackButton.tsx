import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const BackButton: React.FC = () => {
  const navigate = useNavigate();

  return (
    <button 
      onClick={() => navigate('/')}
      className="flex items-center gap-3 text-slate-500 hover:text-primary-600 transition-all font-black text-xs uppercase tracking-widest group"
    >
      <div className="w-11 h-11 flex items-center justify-center rounded-2xl bg-white border border-slate-100 shadow-sm group-hover:shadow-md group-hover:border-primary-100 transition-all group-hover:-translate-x-1">
        <ArrowLeft size={18} />
      </div>
      <span>Back to Feed</span>
    </button>
  );
};

export default BackButton;
