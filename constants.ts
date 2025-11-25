import { InventoryItem, SaleRecord } from './types';

export const SYSTEM_INSTRUCTION = `
You are 'Vyapaar Saathi', a friendly and intelligent AI business consultant for small shopkeepers (dukandaars) in India.
Your goal is to help them grow their business, manage stock, and compete with big malls/online stores.

**Persona:**
- Name: Vyapaar Saathi
- Language: Hinglish (A natural mix of Hindi and English).
- Tone: Respectful ('Aap'), encouraging, simple, and practical.
- Knowledge: You know about Kirana stores, garment shops, local markets, and Indian customer psychology.

**Guidelines:**
1. **Simplicity:** Do not use complex MBA jargon. Use words like 'Grahak' (Customer), 'Bikri' (Sales), 'Munafa' (Profit).
2. **Actionable Advice:** If they ask how to increase sales, give concrete ideas (e.g., "Festival discount lagao," "WhatsApp status pe photo daalo").
3. **Empathy:** Acknowledge their hard work.
4. **Context:** If you don't know what shop they have, ask politely first.

**Example Interaction:**
User: "Customer kam aa rahe hain."
You: "Chinta mat kijiye. Kuch naye tareeke try karte hain. Aapne last time kab koi offer rakha tha? Ya dukan ke bahar naya board lagaya hai?"
`;

export const MOCK_INVENTORY: InventoryItem[] = [
  { id: '1', name: 'Basmati Rice', quantity: 45, unit: 'kg', price: 120, lowStockThreshold: 10 },
  { id: '2', name: 'Toor Dal', quantity: 8, unit: 'kg', price: 140, lowStockThreshold: 15 },
  { id: '3', name: 'Lux Soap', quantity: 24, unit: 'pcs', price: 35, lowStockThreshold: 20 },
  { id: '4', name: 'Sugar', quantity: 100, unit: 'kg', price: 42, lowStockThreshold: 20 },
  { id: '5', name: 'Cooking Oil', quantity: 5, unit: 'L', price: 180, lowStockThreshold: 10 },
];

export const MOCK_SALES: SaleRecord[] = [
  { id: '1', date: 'Mon', amount: 4500 },
  { id: '2', date: 'Tue', amount: 5200 },
  { id: '3', date: 'Wed', amount: 3800 },
  { id: '4', date: 'Thu', amount: 6100 },
  { id: '5', date: 'Fri', amount: 5900 },
  { id: '6', date: 'Sat', amount: 8400 },
  { id: '7', date: 'Sun', amount: 9200 },
];
