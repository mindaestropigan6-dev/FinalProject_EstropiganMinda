import React, { useEffect, useState } from 'react';
import '../css_style/AddOns.css';

interface AddOnItem {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface ItemDetail {
  name: string;
  unitCost: number;
  quantity: number;
  totalCost: number;
}

interface AddOnsProps {
  onSelectionChange: (items: ItemDetail[]) => void;
}

// ✅ Using image URLs
const addOns: AddOnItem[] = [
  {
    id: 1,
    name: 'Projectors',
    price: 200,
    image: 'https://tse4.mm.bing.net/th/id/OIP.eGvALw8Ik6dNv0aW6j-RQQHaE8?pid=Api&P=0&h=180',
  },
  {
    id: 2,
    name: 'Speaker',
    price: 35,
    image: 'https://tse4.mm.bing.net/th/id/OIP.FOgFlIQCeshAVK5_vED_OwHaHa?pid=Api&P=0&h=180',
  },
  {
    id: 3,
    name: 'Microphones',
    price: 45,
    image: 'https://tse2.mm.bing.net/th/id/OIP.XXtT4oh7Lk8rHITUEV5_BAHaE8?pid=Api&P=0&h=180',
  },
  {
    id: 4,
    name: 'Whiteboards',
    price: 80,
    image: 'https://tse2.mm.bing.net/th/id/OIP.QqwSWrHh1lgjNgO9YdJmeAHaFL?pid=Api&P=0&h=180',
  },
  {
    id: 6,
    name: 'Signage',
    price: 80,
    image: 'https://tse2.mm.bing.net/th/id/OIP.3trshquAq5BvnUhBjKO-iQHaE4?pid=Api&P=0&h=180',
  },
];

const AddOns: React.FC<AddOnsProps> = ({ onSelectionChange }) => {
  const [quantities, setQuantities] = useState<number[]>(Array(addOns.length).fill(0));

  const increment = (index: number) => {
    const newQuantities = [...quantities];
    newQuantities[index]++;
    setQuantities(newQuantities);
  };

  const decrement = (index: number) => {
    const newQuantities = [...quantities];
    if (newQuantities[index] > 0) newQuantities[index]--;
    setQuantities(newQuantities);
  };

  const totalCost = quantities.reduce((total, qty, i) => total + qty * addOns[i].price, 0);

  useEffect(() => {
    const selectedItems: ItemDetail[] = addOns
      .map((item, i) => ({
        name: item.name,
        unitCost: item.price,
        quantity: quantities[i],
        totalCost: quantities[i] * item.price,
      }))
      .filter(item => item.quantity > 0);

    onSelectionChange(selectedItems);
  }, [quantities, onSelectionChange]);

  return (
    <div className="addons-container">
      <h2 className="section-title">Add-ons Selection</h2>
      <div className="addons-grid">
        {addOns.map((item, index) => (
          <div key={item.id} className="addon-card">
            <img
              src={item.image}
              alt={item.name}
              className="addon-image"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/150';
              }}
            />
            <h3>{item.name}</h3>
            <p>${item.price}</p>
            <div className="quantity-controls">
              <button onClick={() => decrement(index)}>-</button>
              <span>{quantities[index]}</span>
              <button onClick={() => increment(index)}>+</button>
            </div>
          </div>
        ))}
      </div>
      <div className="total-cost">Total Cost: ${totalCost}</div>
    </div>
  );
};

export default AddOns;