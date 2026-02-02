window.global = window; // Tambahkan ini di baris paling atas
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HabitTracker from "./components/HabitTracker";
import MoneyManagement from "./components/MoneyManagement";
import Auth from "./components/Auth";
import ChatPopup from "./components/ChatPopup";

function App() {
  const [activePage, setActivePage] = useState(() => {
    return localStorage.getItem("lastActivePage") || "Daily Tracker";
  });

  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem("token"));
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tokenFromUrl = params.get("token");

    if (tokenFromUrl) {
      localStorage.setItem("token", tokenFromUrl);
      setIsAuthenticated(true);
      setActivePage("Daily Tracker");
      window.history.replaceState({}, document.title, "/");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("lastActivePage", activePage);
  }, [activePage]);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setActivePage("Daily Tracker");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("lastActivePage");
    setIsAuthenticated(false);
    setIsChatOpen(false); // Otomatis tutup chat saat logout
  };

  const toggleChat = () => {
    setIsChatOpen((prev) => !prev);
  };

  if (!isAuthenticated) {
    return <Auth onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="app-container" style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Navbar menerima toggleChat untuk mengontrol state isChatOpen */}
      <Navbar
        onSelect={setActivePage}
        activePage={activePage}
        onLogout={handleLogout}
        onToggleChat={toggleChat}
        isChatOpen={isChatOpen}
      />

      <main className="main-content">
        {activePage === "Daily Tracker" && <HabitTracker />}
        {activePage === "Money Management" && <MoneyManagement />}
      </main>

      {/* Taruh di sini agar melayang secara independen */}
      <ChatPopup
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />

      <Footer />
    </div>
  );
}

export default App;