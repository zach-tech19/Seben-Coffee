import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { MenuItem } from '../data/menuData';

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

interface OrderTrayDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  entries: CartEntry[];
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export const OrderTrayDrawer: React.FC<OrderTrayDrawerProps> = ({
  isOpen,
  onClose,
  entries,
  onIncrement,
  onDecrement,
  onRemove,
  onClear,
}) => {
  const [tableNumber, setTableNumber] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    total: number;
    itemCount: number;
    table: string;
  } | null>(null);

  if (!isOpen) return null;

  const totalAmount = entries.reduce((sum, e) => sum + e.item.price * e.quantity, 0);
  const totalCount = entries.reduce((sum, e) => sum + e.quantity, 0);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (entries.length === 0) return;
    const randomCode = Math.floor(100 + Math.random() * 900);
    setConfirmedOrder({
      orderNumber: `S7-${randomCode}`,
      total: totalAmount,
      itemCount: totalCount,
      table: tableNumber.trim() || 'Counter Pickup',
    });
    onClear();
    setTableNumber('');
    setNotes('');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-labelledby="tray-heading">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#D59638]/30 bg-[#120B07] text-[#FAF5EE] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#D59638]/20 px-6 py-5">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-5 w-5 text-[#E8AF4E]" aria-hidden="true" />
            <h2 id="tray-heading" className="text-lg font-bold tracking-tight">
              Your Order Tray
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#C9B9A6] transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-[#E8AF4E]"
            aria-label="Close order tray"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {confirmedOrder && entries.length === 0 ? (
            <div className="rounded-xl border border-[#D59638]/40 bg-[#1B110B] p-6 text-center">
              <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-[#E8AF4E]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-wider text-[#E8AF4E]">
                Order #{confirmedOrder.orderNumber} Confirmed
              </p>
              <h3 className="mt-1 text-xl font-bold text-white">Preparing at the Bar</h3>
              <p className="mt-2 text-sm text-[#C9B9A6]">
                {confirmedOrder.itemCount} {confirmedOrder.itemCount === 1 ? 'item' : 'items'} ·{' '}
                <span className="font-semibold text-[#FAF5EE] tabular-nums">
                  {confirmedOrder.total} ብር
                </span>{' '}
                · {confirmedOrder.table}
              </p>
              <button
                type="button"
                onClick={() => setConfirmedOrder(null)}
                className="mt-5 inline-flex items-center justify-center rounded-lg border border-[#D59638]/40 px-4 py-2 text-sm font-medium text-[#F4C86C] transition-colors hover:bg-[#D59638]/15"
              >
                Start Another Order
              </button>
            </div>
          ) : entries.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#D59638]/25 bg-[#1B110B] text-[#E8AF4E]">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-white">Your tray is empty</h3>
              <p className="mt-1.5 max-w-xs text-sm text-[#C9B9A6]">
                Select hot drinks or fresh fast food from the menu to calculate your table total in Birr.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-white/8">
              {entries.map(({ item, quantity }) => (
                <li key={item.id} className="flex items-start justify-between gap-4 py-4">
                  <div className="min-w-0 flex-1">
                    <p className="text-base font-semibold text-white">{item.nameAm}</p>
                    <p className="text-xs text-[#C9B9A6]">{item.nameEn}</p>
                    <p className="mt-1 text-sm font-semibold text-[#F4C86C] tabular-nums">
                      {item.price * quantity} {item.currency}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onDecrement(item.id)}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D59638]/30 bg-[#1B110B] text-[#FAF5EE] transition-colors hover:border-[#E8AF4E] focus-visible:outline-2 focus-visible:outline-[#E8AF4E]"
                      aria-label={`Decrease quantity of ${item.nameEn}`}
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-7 text-center text-sm font-semibold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onIncrement(item.id)}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D59638]/30 bg-[#1B110B] text-[#FAF5EE] transition-colors hover:border-[#E8AF4E] focus-visible:outline-2 focus-visible:outline-[#E8AF4E]"
                      aria-label={`Increase quantity of ${item.nameEn}`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(item.id)}
                      className="ml-1 flex h-9 w-9 items-center justify-center rounded-lg text-[#A3927F] transition-colors hover:bg-red-500/10 hover:text-red-300"
                      aria-label={`Remove ${item.nameEn}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {entries.length > 0 && (
          <form onSubmit={handleConfirm} className="border-t border-[#D59638]/20 bg-[#0E0805] px-6 py-5">
            <div className="mb-4 grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="table-number" className="mb-1 block text-xs font-medium text-[#C9B9A6]">
                  Table / Pickup
                </label>
                <input
                  id="table-number"
                  type="text"
                  value={tableNumber}
                  onChange={(e) => setTableNumber(e.target.value)}
                  placeholder="e.g. Table 4"
                  className="w-full rounded-lg border border-[#D59638]/25 bg-[#19100A] px-3 py-2 text-sm text-white placeholder:text-[#7D6C5B] focus:border-[#E8AF4E] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="order-notes" className="mb-1 block text-xs font-medium text-[#C9B9A6]">
                  Note (Optional)
                </label>
                <input
                  id="order-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Less sugar, spicy..."
                  className="w-full rounded-lg border border-[#D59638]/25 bg-[#19100A] px-3 py-2 text-sm text-white placeholder:text-[#7D6C5B] focus:border-[#E8AF4E] focus:outline-none"
                />
              </div>
            </div>

            <div className="mb-4 flex items-center justify-between text-base">
              <span className="text-[#C9B9A6]">Subtotal ({totalCount} items)</span>
              <span className="text-xl font-bold text-[#F4C86C] tabular-nums">{totalAmount} ብር</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClear}
                className="rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-[#C9B9A6] transition-colors hover:bg-white/5 hover:text-white"
              >
                Clear
              </button>
              <button
                type="submit"
                className="gold-gradient-bg flex-1 rounded-lg px-4 py-2.5 text-sm font-bold text-[#160E08] transition-transform hover:brightness-105 active:scale-[0.99]"
              >
                Confirm Table Order
              </button>
            </div>
          </form>
        )}
      </aside>
    </div>
  );
};
