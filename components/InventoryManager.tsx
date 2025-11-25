import React, { useState } from 'react';
import { MOCK_INVENTORY } from '../constants';
import { Search, Plus, AlertCircle, Package } from 'lucide-react';
import { InventoryItem } from '../types';

export const InventoryManager: React.FC = () => {
  const [items, setItems] = useState<InventoryItem[]>(MOCK_INVENTORY);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = items.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4 bg-gray-50 min-h-full pb-24">
      <header className="mb-6 flex justify-between items-center">
        <div>
            <h1 className="text-2xl font-bold text-gray-900">Stock Book</h1>
            <p className="text-gray-500 text-sm">Samaan ki list</p>
        </div>
        <button className="bg-indigo-600 text-white p-2 rounded-full shadow-lg hover:bg-indigo-700 transition">
            <Plus size={24} />
        </button>
      </header>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input 
          type="text" 
          placeholder="Samaan dhundhein..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
        />
      </div>

      {/* Inventory List */}
      <div className="space-y-3">
        {filteredItems.map((item) => {
            const isLowStock = item.quantity <= item.lowStockThreshold;
            return (
                <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${isLowStock ? 'bg-red-50 text-red-600' : 'bg-indigo-50 text-indigo-600'}`}>
                            <Package size={20} />
                        </div>
                        <div>
                            <h3 className="font-semibold text-gray-800">{item.name}</h3>
                            <p className="text-xs text-gray-500">₹{item.price} / {item.unit}</p>
                        </div>
                    </div>
                    
                    <div className="text-right">
                        <div className="flex items-center gap-2 justify-end">
                            <span className={`text-lg font-bold ${isLowStock ? 'text-red-600' : 'text-gray-800'}`}>
                                {item.quantity} {item.unit}
                            </span>
                        </div>
                        {isLowStock && (
                            <div className="flex items-center gap-1 text-[10px] text-red-600 mt-1 bg-red-50 px-2 py-0.5 rounded-full">
                                <AlertCircle size={10} />
                                <span>Kam hai</span>
                            </div>
                        )}
                    </div>
                </div>
            );
        })}
      </div>

      {filteredItems.length === 0 && (
          <div className="text-center py-10 text-gray-400">
              <p>Koi samaan nahi mila.</p>
          </div>
      )}
    </div>
  );
};
