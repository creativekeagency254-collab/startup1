import React from 'react';
import { ChevronDown, ChevronUp, MoreVertical, Monitor, Zap, MessageSquare, Edit3, Link as LinkIcon, CheckCircle2 } from 'lucide-react';

const BottomSection: React.FC = () => {
  return (
    <div className="px-8 mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 items-stretch">
      <div className="lg:col-span-3">
        <AccordionMenu />
      </div>
      <div className="lg:col-span-6">
        <CalendarView />
      </div>
      <div className="lg:col-span-3">
        <TaskList />
      </div>
    </div>
  );
};

const AccordionMenu: React.FC = () => (
  <div className="space-y-6">
    <AccordionItem title="Pension contributions" />
    <AccordionItem title="Devices" isOpen>
      <div className="mt-4 p-4 bg-white rounded-3xl border border-gray-100 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gray-50 rounded-2xl border border-gray-100">
            <img src="https://www.apple.com/v/macbook-air/n/images/overview/m1/m1_chip__ezisx8r8p382_large.jpg" className="w-8 h-8 object-contain" alt="" />
          </div>
          <div>
            <div className="text-sm font-bold text-gray-900">MacBook Air</div>
            <div className="text-[10px] text-gray-400 font-bold">Version M1</div>
          </div>
        </div>
        <button className="p-1.5 hover:bg-gray-50 rounded-full transition-colors">
          <MoreVertical size={16} className="text-gray-400" />
        </button>
      </div>
    </AccordionItem>
    <AccordionItem title="Compensation Summary" />
    <AccordionItem title="Employee Benefits" />
  </div>
);

const AccordionItem: React.FC<{ title: string; isOpen?: boolean; children?: React.ReactNode }> = ({ title, isOpen, children }) => (
  <div className="border-b border-gray-100 pb-4">
    <button className="w-full flex justify-between items-center text-left py-2 hover:bg-gray-50/50 transition-colors rounded-lg px-2 -ml-2">
      <span className="text-sm font-bold text-gray-700">{title}</span>
      {isOpen ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
    </button>
    {isOpen && children}
  </div>
);

const CalendarView: React.FC = () => (
  <div className="bg-white rounded-[40px] p-8 border border-gray-100 shadow-sm relative h-full flex flex-col">
    <div className="flex justify-between items-center mb-10">
      <button className="text-[10px] font-bold text-gray-300 uppercase tracking-widest hover:text-gray-500">August</button>
      <h4 className="text-sm font-bold text-gray-900 tracking-tight">September 2024</h4>
      <button className="text-[10px] font-bold text-gray-300 uppercase tracking-widest hover:text-gray-500">October</button>
    </div>

    <div className="grid grid-cols-6 gap-4 text-center mb-10 border-b border-gray-50 pb-6">
      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, idx) => (
        <div key={day} className="space-y-3">
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{day}</div>
          <div className={`text-sm font-bold transition-colors cursor-pointer ${idx === 2 ? 'text-gray-900' : 'text-gray-300 hover:text-gray-400'}`}>{22 + idx}</div>
        </div>
      ))}
    </div>

    <div className="relative flex-1 min-h-[300px] pt-4">
      {[ '8:00 am', '9:00 am', '10:00 am', '11:00 am'].map((time) => (
          <div key={time} className="flex items-center gap-6 h-16 group">
            <span className="text-[10px] font-bold text-gray-300 w-12 text-right">{time}</span>
            <div className="flex-1 h-[1px] bg-gray-50 group-last:hidden" />
          </div>
      ))}

      {/* Event 1 */}
      <div className="absolute left-[80px] top-[72px] bg-gray-900 text-white p-4 rounded-[24px] flex items-center justify-between gap-6 shadow-xl z-10 w-[240px]">
        <div>
          <div className="text-[11px] font-bold tracking-tight">Weekly Team Sync</div>
          <div className="text-[9px] text-white/50 font-medium">Discuss progress on projects</div>
        </div>
        <div className="flex -space-x-2">
          {[1, 2, 3].map((i) => (
            <img key={i} src={`https://i.pravatar.cc/100?img=${i+20}`} className="w-6 h-6 rounded-full border-2 border-gray-900" alt="" />
          ))}
        </div>
      </div>

      {/* Event 2 */}
      <div className="absolute left-[330px] top-[144px] bg-white border border-gray-100 p-4 rounded-[24px] flex items-center justify-between gap-6 shadow-md w-[200px]">
         <div>
          <div className="text-[11px] font-bold text-gray-900 tracking-tight">Onboarding Session</div>
          <div className="text-[9px] text-gray-400 font-medium">Introduction for new hires</div>
        </div>
        <div className="flex -space-x-2">
          {[1, 2].map((i) => (
            <img key={i} src={`https://i.pravatar.cc/100?img=${i+30}`} className="w-6 h-6 rounded-full border-2 border-white" alt="" />
          ))}
        </div>
      </div>
    </div>
  </div>
);

const TaskList: React.FC = () => (
  <div className="bg-primary rounded-[40px] p-8 text-white h-full flex flex-col shadow-xl">
    <div className="flex justify-between items-center mb-10">
      <h4 className="text-xl font-medium">Onboarding Task</h4>
      <span className="text-3xl font-light">2/8</span>
    </div>

    <div className="space-y-8 flex-1">
      <TaskItem icon={<Monitor size={16} />} title="Interview" time="Sep 13, 08:30" completed />
      <TaskItem icon={<Zap size={16} />} title="Team Meeting" time="Sep 13, 10:30" completed />
      <TaskItem icon={<MessageSquare size={16} />} title="Project Update" time="Sep 13, 13:00" />
      <TaskItem icon={<Edit3 size={16} />} title="Discuss Q3 Goals" time="Sep 13, 14:45" />
      <TaskItem icon={<LinkIcon size={16} />} title="HR Policy Review" time="Sep 13, 16:30" />
    </div>
  </div>
);

const TaskItem: React.FC<{ icon: React.ReactNode; title: string; time: string; completed?: boolean }> = ({ icon, title, time, completed }) => (
  <div className="flex items-center justify-between group cursor-pointer">
    <div className="flex items-center gap-4">
      <div className={`p-2.5 rounded-2xl transition-colors ${completed ? 'bg-white/10' : 'bg-white/5 group-hover:bg-white/10'} text-white`}>
        {icon}
      </div>
      <div>
        <div className={`text-sm font-bold transition-all ${completed ? 'text-white/40 line-through' : 'text-white group-hover:text-white'}`}>{title}</div>
        <div className="text-[10px] text-white/30 font-bold uppercase tracking-wider mt-0.5">{time}</div>
      </div>
    </div>
    <div className={`transition-colors ${completed ? 'text-accent' : 'text-white/10 group-hover:text-white/20'}`}>
      <CheckCircle2 size={20} fill={completed ? 'currentColor' : 'none'} className={completed ? 'text-gray-900' : ''} />
    </div>
  </div>
);

export default BottomSection;
