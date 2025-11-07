import React, { useState } from 'react';
import FrontPage from './components/FrontPage';
import Venue from './components/VenueSelection';
import Add from './components/AddOns';
import Meals from './components/SelectMeals';
import Details from './components/ShowDetails';
import './App.css';

interface ItemDetail {
  name: string;
  unitCost: number;
  quantity: number | string;
  totalCost: number;
}

const App: React.FC = () => {
  const [page, setPage] = useState<'landing' | 'product'>('landing');
  const [showPopup, setShowPopup] = useState(false);

  const [productItems, setProductItems] = useState<ItemDetail[]>([]);
  const [addOnItems, setAddOnItems] = useState<ItemDetail[]>([]);
  const [mealItems, setMealItems] = useState<ItemDetail[]>([]);

  const items = [...productItems, ...addOnItems, ...mealItems];
  const total = items.reduce((acc, item) => acc + item.totalCost, 0);

  return (
    <>
    <header className="navbar">
  <div className="navbar-container">
    <h2 className="navbar-title">CONFERENCE EXPENSE PLANNER</h2>
    <div className="navbar-right">
      <nav className="navbar-links">
        <a href="#venue">Venue</a>
        <a href="#addons">Add-ons</a>
        <a href="#meals">Meals</a>
      </nav>
      <button onClick={() => setShowPopup(true)} className="show-details-button">
        Show Details
      </button>
    </div>
  </div>
</header>

      {/* Landing or Main Content */}
      {page === 'landing' ? (
        <FrontPage onGetStarted={() => setPage('product')} />
      ) : (
        <>
          <section id="venue">
            <Venue onSelectionChange={setProductItems} />
          </section>
          <section id="addons">
            <Add onSelectionChange={setAddOnItems} />
          </section>
          <section id="meals">
            <Meals onSelectionChange={setMealItems} />
          </section>
        </>
      )}

      {/* Popup for Show Details */}
      {showPopup && (
        <Details onClose={() => setShowPopup(false)} items={items} totalCost={total} />
      )}
    </>
  );
};

export default App;
