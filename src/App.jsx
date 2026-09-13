import Header from "./components/Header";
import Navbar from "./components/Navbar";
import BreadCrumb from "./components/BreadCrumb";
import Cart from "./components/Cart";
import Summary from "./components/Summary"
import products from "./data/products";
import { useState } from "react";
import translations from "./translation";

function App() {
const [cartItems, setCartItems] = useState(products);
const [searchTerm, setSearchTerm] = useState("");
const [selectedLanguage, setSelectedLanguage] = useState("En");
const t = translations[selectedLanguage];

const filteredItems = cartItems.filter((item) => {
  const search = searchTerm.toLowerCase();
  return (
    item.name.toLowerCase().includes(search) ||
    item.category.toLowerCase().includes(search) ||
    item.color.toLowerCase().includes(search) ||
    item.size.toLowerCase().includes(search)
  );
});

  const toggleSelect = (id) => {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id
          ? {
            ...item,
            selected: !item.selected,
          }
          : item
      )
    );
  };

  const toggleSelectAll = (isChecked) => {
    setCartItems((currentItems) =>
      currentItems.map((item) => ({
        ...item,
        selected: isChecked,
      }))
    );1
  };

  const allSelected = 
  cartItems.length > 0 && 
  cartItems.every((item) => item.selected);

  const updateQuantity = (id, amount) => {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item
      )
    );
  }

  const deleteItem = (id) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== id)
    );
  }

  const deleteSelected = () => {
    setCartItems((currentItems) =>
    currentItems.filter((item) => !item.selected) );

  }

  const selectedItems = cartItems.filter((item) => item.selected);
  return (
    <div className="min-h-screen bg-gray-100">
      <Header t={t} />
      <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} 
      selectedLanguage={selectedLanguage} setSelectedLanguage={setSelectedLanguage} />
      <BreadCrumb />
      <main className="max-w-7xl mx-auto grid grid-cols-3 gap-8 mt-8 px-6">
        <div className="col-span-2">
          <Cart cartItems={cartItems}
            filteredItems={filteredItems}
            updateQuantity={updateQuantity}
            deleteItem={deleteItem}
            toggleSelect={toggleSelect}
            toggleSelectAll={toggleSelectAll}
            allSelected={allSelected}
            deleteSelected ={deleteSelected}
            t={t}
          />
        </div>
        <Summary cartItems={cartItems} selectedItems={selectedItems} 
        t={t}
        />
      </main>
    </div>
  );
}

export default App; 