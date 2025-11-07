import React, { useEffect, useState } from 'react';
import '../css_style/VenueSelection.css';

interface Room {
  name: string;
  capacity: number;
  price: number;
  image: string;
}

interface ItemDetail {
  name: string;
  unitCost: number;
  quantity: number;
  totalCost: number;
}

interface ProductSelectionProps {
  onSelectionChange: (items: ItemDetail[]) => void;
}

const rooms: Room[] = [
  {
    name: 'Conference Room',
    capacity: 15,
    price: 1500,
    image: 'https://tse2.mm.bing.net/th/id/OIP.NNZcSaBjxACBTnL2Y2yJfQHaEK?pid=Api&P=0&h=180',
  },
  {
    name: 'Auditorium Hall',
    capacity: 200,
    price: 5500,
    image: 'https://tse2.mm.bing.net/th/id/OIP.VDZfOgQ447wHNTWhFI58lAHaE8?pid=Api&P=0&h=180',
  },
  {
    name: 'Presentation Room',
    capacity: 50,
    price: 3500,
    image: 'https://tse1.mm.bing.net/th/id/OIP.EiT6IDR1eIJhMNnh12FtuQHaE8?pid=Api&P=0&h=180',
  },
  {
    name: 'Large Meeting Room',
    capacity: 10,
    price: 1000,
    image: 'https://tse2.mm.bing.net/th/id/OIP.X7qdoUse0IHqLG54n3efkAHaEc?pid=Api&P=0&h=180',
  },
  {
    name: 'Small Meeting Room',
    capacity: 5,
    price: 800,
    image: 'https://tse3.mm.bing.net/th/id/OIP.Dl-CH5aOW8PVvmVZ-IuFzwHaE7?pid=Api&P=0&h=180',
  },
  {
    name: 'Convention Center',
    capacity: 550,
    price: 4000,
    image: 'https://tse3.mm.bing.net/th/id/OIP.r8OW4945w4txDLgCftvUKAHaHa?pid=Api&P=0&h=180',
  },
  {
    name: 'Community centers',
    capacity: 50,
    price: 1500,
    image: 'https://tse3.mm.bing.net/th/id/OIP.tRUigBBwQ3U0Kuv1B-7_NQHaD7?pid=Api&P=0&h=180',
  },
  {
    name: 'Theaters',
    capacity: 100,
    price: 1200,
    image: 'https://tse2.mm.bing.net/th/id/OIP.NB5qcF663MMxg17015o7XgHaE7?pid=Api&P=0&h=180',
  },
  
];

const ProductSelection: React.FC<ProductSelectionProps> = ({ onSelectionChange }) => {
  const [quantities, setQuantities] = useState<number[]>(new Array(rooms.length).fill(0));

  const handleIncrement = (index: number) => {
    const newQuantities = [...quantities];
    newQuantities[index]++;
    setQuantities(newQuantities);
  };

  const handleDecrement = (index: number) => {
    const newQuantities = [...quantities];
    if (newQuantities[index] > 0) newQuantities[index]--;
    setQuantities(newQuantities);
  };

  const totalCost = quantities.reduce((total, qty, i) => total + qty * rooms[i].price, 0);

  // Notify parent of selection changes
  useEffect(() => {
    const selectedItems: ItemDetail[] = rooms
      .map((room, i) => ({
        name: room.name,
        unitCost: room.price,
        quantity: quantities[i],
        totalCost: quantities[i] * room.price,
      }))
      .filter(item => item.quantity > 0);

    onSelectionChange(selectedItems);
  }, [quantities, onSelectionChange]);

  return (
    <div className="product-selection-container">
      <section className="venue-section" id="venue">
        <h2>Venue Room Selection</h2>
        <div className="room-grid">
          {rooms.map((room, index) => (
            <div key={index} className="room-card">
              <img src={room.image} alt={room.name} />
              <h3>{room.name} (Capacity: {room.capacity})</h3>
              <p>${room.price}</p>
              <div className="quantity-controls">
                <button onClick={() => handleDecrement(index)}>-</button>
                <span>{quantities[index]}</span>
                <button onClick={() => handleIncrement(index)}>+</button>
              </div>
            </div>
          ))}
        </div>
        <div className="total-cost">Total Cost: ${totalCost}</div>
      </section>
    </div>
  );
};

export default ProductSelection;