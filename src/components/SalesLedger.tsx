import { TrendingUp, CreditCard, Banknote, Landmark, Receipt, ChevronLeft, ChevronRight } from 'lucide-react';
import { SaleTransaction } from '../types';
import { motion } from 'motion/react';

interface StatCardProps {
  label: string;
  value: string;
  subtext: string;
  trend?: string;
  variant?: 'default' | 'progress';
}

export function StatCard({ label, value, subtext, trend, variant = 'default' }: StatCardProps) {
  return (
    <div className="bg-white border border-outline-variant/30 rounded-xl p-6 shadow-sm relative overflow-hidden">
      {trend && (
        <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary-container rounded-full opacity-10 blur-xl" />
      )}
      <p className="text-xs font-bold text-on-surface-variant tracking-wider uppercase mb-2">{label}</p>
      <h3 className="text-3xl font-extrabold text-on-surface">{value}</h3>
      {variant === 'default' && (
        <p className={`text-xs mt-2 flex items-center gap-1 ${trend ? 'text-primary font-semibold' : 'text-on-surface-variant'}`}>
          {trend && <TrendingUp size={14} />}
          {trend || subtext}
        </p>
      )}
      {variant === 'progress' && (
        <div className="mt-4">
          <div className="w-full bg-surface-container-highest h-1.5 rounded-full overflow-hidden">
            <div className="bg-secondary h-full rounded-full w-[65%]" />
          </div>
        </div>
      )}
    </div>
  );
}

const PAYMENT_ICONS = {
  'Credit': CreditCard,
  'Cash': Banknote,
  'Transfer': Landmark,
};

const PAYMENT_COLORS = {
  'Credit': 'bg-secondary-container/20 text-on-secondary-container',
  'Cash': 'bg-surface-container-highest text-on-surface',
  'Transfer': 'bg-tertiary-container text-on-tertiary-container',
};

export function SalesTable({ sales }: { sales: SaleTransaction[] }) {
  return (
    <div className="bg-white border border-outline-variant/30 rounded-xl overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b-2 border-secondary bg-surface-container-low">
              <th className="p-4 text-xs font-bold text-secondary uppercase tracking-wider">Date & Time</th>
              <th className="p-4 text-xs font-bold text-secondary uppercase tracking-wider">Transaction ID</th>
              <th className="p-4 text-xs font-bold text-secondary uppercase tracking-wider">Product(s) Sold</th>
              <th className="p-4 text-xs font-bold text-secondary uppercase tracking-wider">Payment Method</th>
              <th className="p-4 text-xs font-bold text-secondary uppercase tracking-wider text-right">Total Amount</th>
              <th className="p-4 text-xs font-bold text-secondary uppercase tracking-wider text-center">Action</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {sales.map((sale) => {
              const PaymentIcon = PAYMENT_ICONS[sale.paymentMethod];
              return (
                <tr key={sale.id} className="border-b border-outline-variant/10 zebra-stripe hover:bg-surface-container transition-colors group">
                  <td className="p-4 whitespace-nowrap text-on-surface">{sale.dateTime}</td>
                  <td className="p-4 font-medium text-on-surface-variant font-mono">{sale.transactionId}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <span className="truncate max-w-[200px] font-medium">{sale.products[0].name}</span>
                      <span className="inline-flex items-center justify-center bg-surface-container-high px-1.5 py-0.5 rounded text-[10px] font-bold text-on-surface-variant">
                        x{sale.products[0].quantity}
                      </span>
                      {sale.products.length > 1 && (
                        <span className="text-xs text-on-surface-variant italic">+{sale.products.length - 1} more</span>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold ${PAYMENT_COLORS[sale.paymentMethod]}`}>
                      <PaymentIcon size={14} />
                      {sale.paymentMethod}
                    </span>
                  </td>
                  <td className="p-4 text-right font-bold text-on-surface">${sale.totalAmount.toFixed(2)}</td>
                  <td className="p-4 text-center">
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="text-on-surface-variant hover:text-secondary opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Receipt size={18} />
                    </motion.button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-4 border-t border-outline-variant/30 flex items-center justify-between bg-surface-container-low/50">
        <p className="text-xs text-on-surface-variant">Showing 1 to 5 of 342 entries</p>
        <div className="flex items-center gap-2">
          <button className="p-1 rounded text-on-surface-variant hover:bg-surface-container transition-colors disabled:opacity-30" disabled>
            <ChevronLeft size={16} />
          </button>
          <button className="w-7 h-7 rounded-md flex items-center justify-center text-xs font-bold bg-secondary text-white">1</button>
          <button className="w-7 h-7 rounded-md flex items-center justify-center text-xs font-medium text-on-surface-variant hover:bg-surface-container transition-colors">2</button>
          <button className="w-7 h-7 rounded-md flex items-center justify-center text-xs font-medium text-on-surface-variant hover:bg-surface-container transition-colors">3</button>
          <span className="text-on-surface-variant text-xs px-1">...</span>
          <button className="p-1 rounded text-on-surface-variant hover:bg-surface-container transition-colors">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
