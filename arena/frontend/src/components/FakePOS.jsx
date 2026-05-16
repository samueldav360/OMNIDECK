import React, { useState } from 'react';
import { ShoppingCart, Clock } from 'lucide-react';

const MENU_ITEMS = [
  { id: 'b1', name: 'Smash Burger', category: 'Burger', price: 9.50 },
  { id: 'c1', name: 'Espresso Intenso', category: 'Coffee', price: 2.80 },
  { id: 'a1', name: 'Cerveza IPA Artesanal', category: 'Alcohol', price: 5.00 },
  { id: 'd1', name: 'Volcán de Chocolate', category: 'Dessert', price: 4.50 }
];

export default function FakePOS({ onTriggerWebhook }) {
  const [cart, setCart] = useState([]);
  const [timestamp, setTimestamp] = useState("19:30"); // Simular tarde-noche por defecto

  const addToCart = (item) => setCart([...cart, item]);
  const clearCart = () => setCart([]);

  const total = cart.reduce((acc, curr) => acc + curr.price, 0);

  const executeCheckout = () => {
    const payload = {
      user_id: "token_hackathon_2026",
      timestamp,
      items: cart,
      total: parseFloat(total.toFixed(2))
    };
    onTriggerWebhook(payload);
    clearCart();
  };

  return (
    <div className="w-full h-full bg-slate-100 p-6 flex flex-col text-slate-800 border-r border-slate-300">
      <div className="border-b pb-4 mb-4">
        <h2 className="text-xl font-black text-slate-500 uppercase tracking-wider">Sistema 1: POS Corporativo</h2>
        <p className="text-xs text-slate-400">Simulación de pasarela física de pago (Cero Fricción)</p>
      </div>

      {/* Selector de Horario Avanzado para Forzar Combos en la Demo */}
      <div className="mb-4 bg-slate-200 p-3 rounded-lg flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Clock size={16} /> Contenido Contextual:
        </div>
        <select 
          value={timestamp} 
          onChange={(e) => setTimestamp(e.target.value)}
          className="bg-white border rounded px-2 py-1 text-sm font-bold"
        >
          <option value="08:30">08:30 AM (Mañana / Desayuno)</option>
          <option value="19:45">07:45 PM (Noche / Forzar Sinergias)</option>
        </select>
      </div>

      {/* Grid de Productos */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {MENU_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => addToCart(item)}
            className="p-3 bg-white border border-slate-300 rounded-xl shadow-sm hover:border-indigo-500 hover:bg-indigo-50/50 active:scale-95 transition text-left"
          >
            <p className="font-bold text-sm text-slate-900">{item.name}</p>
            <div className="flex justify-between items-center mt-1">
              <span className="text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-500">{item.category}</span>
              <span className="font-extrabold text-indigo-600">${item.price.toFixed(2)}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Carrito de Compras */}
      <div className="mt-auto bg-white border border-slate-300 rounded-2xl p-4 flex flex-col shadow-inner">
        <div className="flex justify-between items-center mb-3 font-bold text-sm text-slate-600">
          <span className="flex items-center gap-1"><ShoppingCart size={16}/> Ítems en Caja ({cart.length})</span>
          <button onClick={clearCart} className="text-xs text-red-500 hover:underline">Vaciar</button>
        </div>

        <div className="max-h-32 overflow-y-auto space-y-1 mb-4">
          {cart.map((item, idx) => (
            <div key={idx} className="flex justify-between text-xs py-1 border-b border-slate-100">
              <span className="text-slate-700">{item.name}</span>
              <span className="font-semibold">${item.price.toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center border-t pt-3 mb-4">
          <span className="text-sm font-bold text-slate-500">TOTAL FACTURADO:</span>
          <span className="text-2xl font-black text-slate-900">${total.toFixed(2)}</span>
        </div>

        <button
          onClick={executeCheckout}
          disabled={cart.length === 0}
          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed shadow-md active:scale-[0.99] transition"
        >
          SIMULAR PAGO (ENVIAR WEBHOOK)
        </button>
      </div>
    </div>
  );
}