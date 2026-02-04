import React from 'react';
import { Play, Pause, RotateCcw, ArrowUpRight } from 'lucide-react';
import { cn } from '../lib/utils';

const MiddleSection: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-8 mt-10">
      <ProfileCard />
      <ProgressChart />
      <TimeTracker />
      <OnboardingStatus />
    </div>
  );
};

const ProfileCard = () => (
  <div className="relative h-80 rounded-[40px] overflow-hidden group shadow-xl shadow-gray-200/50">
    <img
      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop"
      alt="Lora Piterson"
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
    <div className="absolute bottom-6 left-6 text-white">
      <h2 className="text-2xl font-bold">Lora Piterson</h2>
      <p className="text-sm opacity-80">UX/UI Designer</p>
    </div>
    <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full border border-white/30 text-gray-900 font-bold text-sm shadow-lg">
      $1,200
    </div>
  </div>
);

const ProgressChart = () => {
  const days = [
    { day: 'S', height: 'h-12' },
    { day: 'M', height: 'h-24' },
    { day: 'T', height: 'h-16' },
    { day: 'W', height: 'h-20' },
    { day: 'T', height: 'h-14' },
    { day: 'F', height: 'h-32' },
    { day: 'S', height: 'h-12' },
  ];

  return (
    <div className="bg-white rounded-[40px] p-8 h-80 flex flex-col shadow-xl shadow-gray-100/50 border border-gray-50">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900">Progress</h3>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-3xl font-bold">6.1 h</span>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Work time this week</span>
          </div>
        </div>
        <button className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors">
          <ArrowUpRight size={16} />
        </button>
      </div>

      <div className="flex-1 flex items-end justify-between gap-2 px-2">
        {days.map((day, idx) => {
          const color = day.day === 'F' ? 'bg-accent' : 'bg-primary';
          return (
            <div key={idx} className="flex flex-col items-center gap-3 group relative">
              {day.day === 'F' && (
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-accent text-gray-900 text-[10px] font-bold px-2 py-1 rounded-md whitespace-nowrap shadow-lg animate-bounce">
                  5h 23m
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-accent rotate-45" />
                </div>
              )}
              <div className={cn("w-6 rounded-full transition-all duration-300 group-hover:opacity-80", day.height, color)} />
              <span className="text-[10px] font-bold text-gray-400">{day.day}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const TimeTracker = () => {
  // Generate tick marks
  const ticks = Array.from({ length: 60 }).map((_, i) => (
    <div
      key={i}
      className="absolute w-0.5 h-1.5 bg-gray-200 left-1/2 top-0 origin-[0_64px]"
      style={{ transform: `translateX(-50%) rotate(${i * 6}deg)` }}
    />
  ));

  return (
    <div className="bg-white rounded-[40px] p-8 h-80 flex flex-col items-center justify-between shadow-xl shadow-gray-100/50 border border-gray-50">
      <div className="w-full flex justify-between items-start">
        <h3 className="text-xl font-bold text-gray-900">Time tracker</h3>
        <button className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors">
          <ArrowUpRight size={16} />
        </button>
      </div>

      <div className="relative w-32 h-32 flex items-center justify-center">
        {/* Ticks */}
        <div className="absolute inset-0">
          {ticks}
        </div>

        {/* Circular progress */}
        <svg className="w-full h-full -rotate-90 relative z-10">
          <circle
            cx="64"
            cy="64"
            r="54"
            fill="none"
            className="stroke-background"
            strokeWidth="8"
          />
          <circle
            cx="64"
            cy="64"
            r="54"
            fill="none"
            className="stroke-accent"
            strokeWidth="8"
            strokeDasharray={2 * Math.PI * 54}
            strokeDashoffset={2 * Math.PI * 54 * 0.3}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
          <span className="text-2xl font-bold">02:35</span>
          <span className="text-[8px] font-bold text-gray-400 uppercase tracking-wider">Work time</span>
        </div>
      </div>

      <div className="w-full flex items-center justify-between">
        <div className="flex gap-3">
          <button className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-600">
            <Play size={18} fill="currentColor" />
          </button>
          <button className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-600">
            <Pause size={18} fill="currentColor" />
          </button>
        </div>
        <button className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-black transition-shadow shadow-lg shadow-black/20">
          <RotateCcw size={18} />
        </button>
      </div>
    </div>
  );
};

const OnboardingStatus = () => (
  <div className="bg-accent rounded-[40px] p-8 h-80 flex flex-col justify-between shadow-xl shadow-accent/30 border border-white/20">
    <div className="flex justify-between items-start">
      <h3 className="text-xl font-bold text-gray-900">Onboarding</h3>
      <span className="text-4xl font-light text-gray-900">18%</span>
    </div>

    <div className="space-y-6">
      <div className="flex gap-2 items-end h-16">
        <div className="flex flex-col gap-2 flex-1">
          <span className="text-[10px] font-bold text-gray-900/60">30%</span>
          <div className="h-6 bg-white/30 rounded-full w-full" />
        </div>
        <div className="flex flex-col gap-2 flex-1">
          <span className="text-[10px] font-bold text-gray-900/60">25%</span>
          <div className="h-10 bg-primary rounded-full w-full" />
        </div>
        <div className="flex flex-col gap-2 flex-1">
          <span className="text-[10px] font-bold text-gray-900/60">0%</span>
          <div className="h-4 bg-white/20 rounded-full w-full" />
        </div>
      </div>

      <div className="bg-white/30 rounded-2xl p-4 flex justify-between items-center backdrop-blur-sm border border-white/20">
        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-900">Task</span>
        <div className="flex -space-x-2">
          {[1, 2, 3].map((i) => (
            <img
              key={i}
              src={`https://i.pravatar.cc/100?u=${i+20}`}
              className="w-8 h-8 rounded-full border-2 border-accent shadow-sm"
              alt=""
            />
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default MiddleSection;
