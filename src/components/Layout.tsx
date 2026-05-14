import { LayoutDashboard, Package, ListPlus, ReceiptText, PlusCircle, Search, Bell, Settings } from 'lucide-react';
import { motion } from 'motion/react';

export function Sidebar() {
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', active: false },
    { icon: Package, label: 'Product List', active: false },
    { icon: ListPlus, label: 'Add Product', active: false },
    { icon: ReceiptText, label: 'Sales Ledger', active: true },
  ];

  return (
    <nav className="fixed left-0 top-0 h-full w-[280px] bg-secondary border-r border-outline-variant flex flex-col py-6 z-30">
      <div className="px-6 mb-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded bg-primary-container flex items-center justify-center text-on-primary-container font-bold text-lg">
          M
        </div>
        <div>
          <h1 className="text-xl font-bold text-primary-container leading-none">Mini Stock Manager</h1>
          <p className="text-xs text-secondary-container/80 mt-1">Retail Operations</p>
        </div>
      </div>

      <div className="flex-1 px-3 space-y-1">
        {navItems.map((item) => (
          <a
            key={item.label}
            href="#"
            className={`flex items-center gap-3 py-3 rounded-lg transition-all duration-200 ease-in-out pl-4 font-medium text-sm ${
              item.active
                ? 'text-primary-container font-bold border-l-4 border-primary-container pl-3 bg-white/10'
                : 'text-white hover:text-primary-container hover:bg-white/5'
            }`}
          >
            <item.icon size={20} />
            {item.label}
          </a>
        ))}
      </div>

      <div className="px-6 mt-auto">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-3 bg-primary-container text-secondary font-bold rounded shadow-sm hover:bg-white hover:text-secondary transition-colors flex items-center justify-center gap-2"
        >
          <PlusCircle size={18} />
          New Sale
        </motion.button>
      </div>
    </nav>
  );
}

export function TopNav() {
  return (
    <header className="fixed top-0 right-0 w-[calc(100%-280px)] h-16 bg-white border-b border-outline-variant flex justify-between items-center px-8 ml-[280px] z-20">
      <div className="flex items-center">
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={16} />
          <input
            type="text"
            placeholder="Search ledger..."
            className="w-full pl-9 pr-4 py-1.5 bg-surface-container-low border border-outline-variant rounded-full text-sm text-on-surface focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="text-on-surface-variant hover:text-secondary transition-colors p-2 rounded-full hover:bg-surface-container">
          <Bell size={20} />
        </button>
        <button className="text-on-surface-variant hover:text-secondary transition-colors p-2 rounded-full hover:bg-surface-container">
          <Settings size={20} />
        </button>
        <div className="h-8 w-[1px] bg-outline-variant mx-2" />
        <div className="flex items-center gap-3">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAUftw1ytWPVW2pYyNTtJg-yl_zX0pKOugUP-l9D-YLIdRyNpEkOeRuqMB1vTj9ODH6AB8qv_FrWXg0Br8qJbH0LTKwTG5BPrE7YdpSc8IBbpMWVoRPVBwvOaJ_U5o-joZz5emWKGYdRbGLs55kF0FMpujNEehiGHL-TJ4Mikkw1pyH80Va96CfUTEYhTLzMzduPCmKBkEX_G0jfiIse2y3SQ5VTCXVw7Vsi7h-fkxjg46R8HRxvpUHG0O4dPqYXAsRCOuWcxC63Z5"
            alt="User"
            className="w-8 h-8 rounded-full border border-outline-variant object-cover"
          />
        </div>
      </div>
    </header>
  );
}
