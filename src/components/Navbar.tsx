
import { Settings, Bell, User } from 'lucide-react';

const Navbar: React.FC = () => {
  const navItems = [
    { name: 'Dashboard', active: true },
    { name: 'People', active: false },
    { name: 'Hiring', active: false },
    { name: 'Devices', active: false },
    { name: 'Apps', active: false },
    { name: 'Salary', active: false },
    { name: 'Calendar', active: false },
    { name: 'Reviews', active: false },
  ];

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white/50 backdrop-blur-md rounded-full mt-4 mx-4">
      <div className="flex items-center gap-2">
        <span className="text-2xl font-semibold tracking-tight">Crextio</span>
      </div>

      <div className="flex items-center bg-white/30 p-1 rounded-full gap-1">
        {navItems.map((item) => (
          <button
            key={item.name}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              item.active
                ? 'bg-primary text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <button className="flex items-center gap-1.5 text-gray-600 hover:text-black">
          <Settings size={20} />
          <span className="text-sm font-medium">Setting</span>
        </button>
        <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-full">
          <Bell size={20} />
        </button>
        <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-full">
          <User size={20} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
