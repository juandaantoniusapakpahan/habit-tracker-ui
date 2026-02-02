import { useState } from "react";
import "./css/Navbar.css";

export default function Navbar({ onSelect, onLogout, activePage, onToggleChat, isChatOpen }) {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = (menu) => {
    onSelect(menu);
    setIsOpen(false);
  };

  const LogOutIcon = ({ size = 20, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );

  const ChatIcon = ({ size = 22, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
    </svg>
  );

  return (
    <>
      <nav className="navbar">
        <div className="navbar-brand">TrackerApp</div>

        <div className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
          <span className={isOpen ? "bar open" : "bar"}></span>
          <span className={isOpen ? "bar open" : "bar"}></span>
          <span className={isOpen ? "bar open" : "bar"}></span>
        </div>

        <ul className={`navbar-menu ${isOpen ? "open" : ""}`}>
          {["Daily Tracker", "Money Management"].map((menu) => (
            <li
              key={menu}
              className={activePage === menu ? "active" : ""}
              onClick={() => handleClick(menu)}
            >
              {menu}
            </li>
          ))}
          {/* POSISI: DI ANTARA MONEY MANAGEMENT DAN LOGOUT */}
          <li
            className={`nav-chat-icon ${isChatOpen ? "chat-active" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              onToggleChat();
            }}
            title="Global Chat"
            style={{ cursor: 'pointer' }}
          >
            <ChatIcon color={isChatOpen ? "#4facfe" : "white"} />
            <span className="mobile-only-text"></span>
          </li>

          <li className="logout-button-mobile" onClick={() => {
            setShowLogoutModal(true);
            setIsOpen(false);
          }}>
            Logout
          </li>

          <li className="logout-icon-desktop" onClick={() => setShowLogoutModal(true)}>
            <LogOutIcon size={20} color="white" />
          </li>
        </ul>
      </nav>

      {showLogoutModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="icon-circle-danger">
              <LogOutIcon size={32} color="#ff4d4d" />
            </div>
            <h3>Keluar dari Aplikasi?</h3>
            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setShowLogoutModal(false)}>Batal</button>
              <button className="btn-confirm" onClick={onLogout}>Keluar</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}