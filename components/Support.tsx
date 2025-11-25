import React from 'react';
import { PhoneCall, MessageCircle, HelpCircle, Video } from 'lucide-react';

export const Support: React.FC = () => {
    return (
        <div className="p-4 bg-gray-50 min-h-full pb-24">
            <header className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Madad Kendra</h1>
                <p className="text-gray-500 text-sm">Hum aapki seva mein hain</p>
            </header>

            <div className="space-y-4">
                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="bg-green-100 p-3 rounded-full text-green-600">
                        <PhoneCall size={24} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-800">Call Karein</h3>
                        <p className="text-xs text-gray-500 mb-2">Subah 9 se Shaam 9 tak</p>
                        <button className="bg-green-600 text-white text-xs px-4 py-2 rounded-lg font-medium">
                            Call Now
                        </button>
                    </div>
                </div>

                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                        <MessageCircle size={24} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-800">WhatsApp Chat</h3>
                        <p className="text-xs text-gray-500 mb-2">Turant jawaab payein</p>
                        <button className="bg-blue-600 text-white text-xs px-4 py-2 rounded-lg font-medium">
                            Message Karein
                        </button>
                    </div>
                </div>

                <div className="mt-8">
                    <h3 className="font-semibold text-gray-700 mb-3">Aksar puche jane wale sawal</h3>
                    <div className="space-y-2">
                         {[
                             "App kaise use karein?",
                             "Sales entry kaise edit karein?",
                             "Data backup kaise lein?"
                         ].map((q, i) => (
                             <button key={i} className="w-full bg-white p-4 rounded-lg border border-gray-200 text-left text-sm text-gray-700 flex justify-between items-center">
                                 {q}
                                 <HelpCircle size={16} className="text-gray-400" />
                             </button>
                         ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
