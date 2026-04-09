import React from 'react';

const OrderFilters = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="flex flex-col">
        <label className="text-xs font-semibold text-feng-gold mb-1 uppercase">Buscar Cliente</label>
        <input 
          type="text" 
          placeholder="Ex: Erick..." 
          className="bg-gray-900 border border-gray-700 text-white rounded-lg px-4 py-2 focus:ring-1 focus:ring-feng-gold outline-none"
        />
      </div>
      <div className="flex flex-col">
        <label className="text-xs font-semibold text-feng-gold mb-1 uppercase">Data Início</label>
        <input 
          type="date" 
          className="bg-gray-900 border border-gray-700 text-white rounded-lg px-4 py-2 focus:ring-1 focus:ring-feng-gold outline-none"
        />
      </div>
      <div className="flex flex-col">
        <label className="text-xs font-semibold text-feng-gold mb-1 uppercase">Data Fim</label>
        <input 
          type="date" 
          className="bg-gray-900 border border-gray-700 text-white rounded-lg px-4 py-2 focus:ring-1 focus:ring-feng-gold outline-none"
        />
      </div>
    </div>
  );
};

export default OrderFilters;