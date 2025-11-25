import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { MOCK_SALES } from '../constants';
import { IndianRupee, TrendingUp, AlertTriangle, Users } from 'lucide-react';

export const Dashboard: React.FC = () => {
  return (
    <div className="p-4 space-y-6 pb-24 bg-gray-50 min-h-full">
      <header>
        <h1 className="text-2xl font-bold text-gray-900">Namaste, Dukandaar!</h1>
        <p className="text-gray-500 text-sm mt-1">Aaj ka hisaab-kitaab</p>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 text-green-600 mb-2">
            <div className="p-1.5 bg-green-100 rounded-lg">
              <IndianRupee size={18} />
            </div>
            <span className="text-xs font-semibold">Aaj Ki Bikri</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">₹4,500</p>
          <p className="text-[10px] text-green-600 mt-1 flex items-center">
            <TrendingUp size={10} className="mr-1" /> Kal se +12%
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 text-orange-600 mb-2">
            <div className="p-1.5 bg-orange-100 rounded-lg">
              <AlertTriangle size={18} />
            </div>
            <span className="text-xs font-semibold">Low Stock</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">3 Items</p>
          <p className="text-[10px] text-gray-400 mt-1">Turant order karein</p>
        </div>
      </div>

      <div className="bg-indigo-600 p-4 rounded-xl text-white shadow-lg relative overflow-hidden">
         <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
                <Users size={18} />
                <span className="text-sm font-medium">Customer Footfall</span>
            </div>
            <p className="text-3xl font-bold">124</p>
            <p className="text-xs opacity-80 mt-1">Pichle hafte se behtar hai!</p>
         </div>
         <div className="absolute right-[-20px] bottom-[-20px] opacity-10">
            <Users size={100} />
         </div>
      </div>

      {/* Chart */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <h3 className="font-semibold text-gray-800 mb-4 text-sm">Pichle 7 din ki bikri</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={MOCK_SALES}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false} 
                tick={{fontSize: 10, fill: '#9CA3AF'}} 
                dy={10}
              />
              <YAxis 
                hide={true} 
              />
              <Tooltip 
                cursor={{fill: '#EEF2FF'}}
                contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
              />
              <Bar 
                dataKey="amount" 
                fill="#4F46E5" 
                radius={[4, 4, 0, 0]} 
                barSize={20}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick Action */}
      <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100">
        <h3 className="font-semibold text-yellow-800 text-sm mb-1">Nayi Scheme Chalu Karein?</h3>
        <p className="text-xs text-yellow-700 mb-3">Tyohaar aa raha hai, offer plan karne ke liye AI se baat karein.</p>
        <button className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-2 rounded-lg w-full">
            Chat Mein Jayein
        </button>
      </div>
    </div>
  );
};
