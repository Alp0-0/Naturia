import { createContext, useState } from 'react';

export const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [credits, setCredits] = useState(500);
  const [inventory, setInventory] = useState([]);

  const storeItems = [
    { id: 1, name: 'Su Matarası', price: 200, icon: '💧' },
    { id: 2, name: 'Pusula', price: 400, icon: '🧭' },
    { id: 3, name: 'Doğa Rehberi', price: 600, icon: '📖' },
    { id: 4, name: 'Saman Şapka', price: 1000, icon: '👒' },
    { id: 5, name: 'İlk Yardım Kiti', price: 1200, icon: '🚑' },
    { id: 6, name: 'Sırt Çantası', price: 2000, icon: '🎒' },
    { id: 7, name: 'Kamp Çadırı', price: 5000, icon: '⛺' }
  ];

  const addCredits = (v) => setCredits(c => c + v);

  const buyItem = (item) => {
    if (credits >= item.price && !inventory.includes(item.id)) {
      setCredits(credits - item.price);
      setInventory([...inventory, item.id]);
    } else {
      alert(inventory.includes(item.id) ? "Zaten sahipsin!" : "Yetersiz kredi!");
    }
  };

  return (
    <GameContext.Provider value={{ credits, addCredits, inventory, storeItems, buyItem }}>
      {children}
    </GameContext.Provider>
  );
};