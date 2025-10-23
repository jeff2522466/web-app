import React, { useState } from "react";
import LandingPage from "./page/user/LandingPage.jsx";
import Listing from "./page/user/listing.jsx";
import OrderPage from "./page/user/order.jsx";
// Remove the incorrect "./pages/" imports
function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [orders, setOrders] = useState([]);

  const navigateTo = (page) => {
    setCurrentPage(page);
  };

  const addOrder = (newOrder) => {
    const order = {
      id: Date.now(),
      ...newOrder,
      status: 'pending',
      orderDate: new Date().toISOString().split('T')[0],
      deliveryDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    };
    setOrders(prev => [...prev, order]);
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  const deleteOrder = (orderId) => {
    setOrders(prev => prev.filter(order => order.id !== orderId));
  };

  return (
    <div className="App">
      {currentPage === 'landing' && (
        <LandingPage 
          onNavigateToListing={() => navigateTo('listing')}
          onNavigateToOrders={() => navigateTo('orders')}
        />
      )}
      {currentPage === 'listing' && (
        <Listing 
          onNavigateToLanding={() => navigateTo('landing')}
          onNavigateToOrders={() => navigateTo('orders')}
          onAddOrder={addOrder}
        />
      )}
      {currentPage === 'orders' && (
        <OrderPage 
          onNavigateToListing={() => navigateTo('listing')}
          orders={orders}
          onUpdateOrderStatus={updateOrderStatus}
          onDeleteOrder={deleteOrder}
        />
      )}
    </div>
  );
}

export default App;