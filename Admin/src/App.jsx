import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify';
import Navbar from './componenet/Navbar/Navbar';
import Sidebar from './componenet/Sidebar/Sidebar';
import Add from './pages/Add/Add';
import List from './pages/List/List';
import Order from "./pages/Order/Order";
import Dashboard from './pages/Dashboard/Dashboard';
import Login from './pages/Login/Login';

const App = () => {
  const [adminToken, setAdminToken] = React.useState(localStorage.getItem('adminToken') || "");
  const [isDarkMode, setIsDarkMode] = React.useState(true);
  const [searchTerm, setSearchTerm] = React.useState("");
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    document.documentElement.setAttribute('data-theme', newMode ? 'dark' : 'light');
    localStorage.setItem('theme', newMode ? 'dark' : 'light');
  };

  React.useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setIsDarkMode(savedTheme === 'dark');
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const url = "http://localhost:5000"
   
  return (
   <div className="app-wrapper">
    {adminToken === "" ? (
      <Login url={url} setToken={setAdminToken} />
    ) : (
      <>
        <Navbar 
          isDarkMode={isDarkMode} 
          toggleTheme={toggleTheme} 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm} 
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />
        <div className='app-content'>
          <Sidebar setToken={setAdminToken} />
          <Routes>
            <Route path="/" element={<Dashboard url={url} searchTerm={searchTerm}/>} />
            <Route path="/dashboard" element={<Dashboard url={url} searchTerm={searchTerm}/>} />
            <Route path="/add" element={<Add url={url}/>} />
            <Route path="/list" element={<List url={url} searchTerm={searchTerm} />} />
            <Route path="/order" element={<Order url={url} searchTerm={searchTerm}/>} />
            <Route path="/orders/processing" element={<Order url={url} filterStatus="Food Processing" title="Processing Orders" subtext="View orders currently being prepared" searchTerm={searchTerm} />} />
            <Route path="/orders/out-for-delivery" element={<Order url={url} filterStatus="Out for Delivery" title="Orders Out for Delivery" subtext="View orders on their way to customers" searchTerm={searchTerm} />} />
            <Route path="/orders/delivered" element={<Order url={url} filterStatus="Delivered" title="Delivered Orders" subtext="View successfully completed orders" searchTerm={searchTerm} />} />
            <Route path="/orders/cancelled" element={<Order url={url} filterStatus="Cancelled" title="Cancelled Orders" subtext="View orders that were cancelled" searchTerm={searchTerm} />} />
          </Routes>
        </div>
      </>
    )}
    <ToastContainer
      theme={isDarkMode ? "dark" : "light"}
      position="top-right"
      autoClose={3000}
      toastStyle={isDarkMode ? { 
        background: '#1a1d27', 
        border: '1px solid rgba(255,255,255,0.08)', 
        color: '#f0f2f8' 
      } : {
        background: '#ffffff',
        border: '1px solid rgba(0,0,0,0.08)',
        color: '#1a1d27'
      }}
    />
   </div>
  )
}

export default App