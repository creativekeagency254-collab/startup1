import React from 'react';
import { Users, UserPlus, Monitor } from 'lucide-react';

const StatHeader: React.FC = () => {
  return (
    <div className="px-8 mt-10">
      <h1 className="text-4xl font-medium text-gray-900 mb-10 tracking-tight">Welcome in, Nixtio</h1>

      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-10">
        <div className="flex flex-wrap gap-4 flex-1">
          <StatProgress label="Interviews" value={85} color="bg-primary" textColor="text-white" />
          <StatProgress label="Hired" value={15} color="bg-accent" textColor="text-gray-900" />
          <StatProgress label="Project time" value={60} color="bg-gray-200" textColor="text-gray-900" pattern />
          <StatProgress label="Output" value={10} color="bg-gray-100" textColor="text-gray-900" />
        </div>

        <div className="flex items-center gap-12">
          <BigStat icon={<Users className="text-gray-300" size={28} />} value="78" label="Employe" />
          <BigStat icon={<UserPlus className="text-gray-300" size={28} />} value="56" label="Hirings" />
          <BigStat icon={<Monitor className="text-gray-300" size={28} />} value="203" label="Projects" />
        </div>
      </div>
    </div>
  );
};

const StatProgress: React.FC<{ label: string; value: number; color: string; textColor: string; pattern?: boolean }> = ({ label, value, color, textColor, pattern }) => (
  <div className="flex-1 min-w-[140px]">
    <span className="text-[10px] font-bold text-gray-400 mb-3 block uppercase tracking-wider">{label}</span>
    <div className="relative h-10 w-full bg-white/50 rounded-full overflow-hidden border border-white/40 shadow-inner">
      <div
        className={`absolute inset-y-0 left-0 ${color} rounded-full transition-all duration-700 ease-out`}
        style={{ width: `${value}%` }}
      >
        {pattern && (
          <div className="w-full h-full opacity-10" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, white 10px, white 20px)'
          }} />
        )}
      </div>
      <span className={`absolute inset-y-0 left-5 flex items-center text-[11px] font-bold ${value > 20 ? textColor : 'text-gray-900'}`}>
        {value}%
      </span>
    </div>
  </div>
);

const BigStat: React.FC<{ icon: React.ReactNode; value: string; label: string }> = ({ icon, value, label }) => (
  <div className="flex items-start gap-4">
    <div className="mt-1">{icon}</div>
    <div>
      <div className="text-6xl font-light tracking-tighter leading-none">{value}</div>
      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">{label}</div>
    </div>
  </div>
);

export default StatHeader;
