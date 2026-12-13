import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Search, Plus, Trophy, Mic, MicOff, Heart, Gift, Grid2X2,
  Crown, MessageCircle, Gamepad2, User, Globe2, ChevronDown,
  Share2, Users, Volume2, Lock, Coins, X
} from "lucide-react";
import "./style.css";

const rooms = [
  {
    id: 1, name: "Hesa", title: "Late night chat", seats: 9,
    listeners: 887, image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900&h=700&fit=crop",
    theme: "gold", live: true
  },
  {
    id: 2, name: "Salman Khan", title: "Welcome to my room", seats: 10,
    listeners: 1196, image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900&h=700&fit=crop",
    theme: "silver", live: true
  },
  {
    id: 3, name: "Janda", title: "UP 3484762", seats: 7,
    listeners: 887, image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=900&h=700&fit=crop",
    theme: "red", live: false
  },
  {
    id: 4, name: "CS Manager", title: "Love Pathan", seats: 8,
    listeners: 864, image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&h=700&fit=crop",
    theme: "gold", live: true
  }
];

function App() {
  const [tab, setTab] = useState("Room");
  const [category, setCategory] = useState("All");
  const [country, setCountry] = useState("Indonesia");
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [muted, setMuted] = useState(true);
  const [liked, setLiked] = useState({});

  const openRoom = (room) => setSelectedRoom(room);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-spacer" />
        <Search size={30} strokeWidth={2.4} />
        <button className="icon-button" aria-label="Create room" onClick={() => setSelectedRoom({ name: "My Room", title: "New voice room", seats: 10, listeners: 1, theme: "gold" })}>
          <Plus size={28} />
        </button>
        <button className="icon-button trophy" aria-label="Ranking"><Trophy size={29} fill="currentColor" /></button>
      </header>

      {tab === "Room" ? (
        <main className="content">
          <nav className="section-tabs" aria-label="Section">
            <button className={tab === "Related" ? "active" : ""} onClick={() => setTab("Related")}>Related</button>
            <button className="active">Room</button>
          </nav>

          <div className="promo" role="button" tabIndex={0}>
            <div className="promo-rays" />
            <div className="trophy-row"><span>🏆</span><b>SSS</b><span>🏆</span></div>
            <div className="promo-title">Coin Seller</div>
          </div>

          <div className="filter-row">
            <button className="filter-hot"><span>★</span> Hot</button>
            <button><span className="flag bd">●</span> BD</button>
            <button><span className="flag pk">☾</span> Pakistan</button>
            <button className="country" onClick={() => setCountry(country === "Indonesia" ? "Pakistan" : "Indonesia")}>
              <span className="flag id">▬</span> {country} <ChevronDown size={22} />
            </button>
          </div>

          <div className="category-row">
            {["All", "Chat", "Sing", "Family", "Friends"].map((item) => (
              <button key={item} className={category === item ? "selected" : ""} onClick={() => setCategory(item)}>{item}</button>
            ))}
            <button className="grid-button" aria-label="Grid view"><Grid2X2 size={24} /></button>
          </div>

          <div className="feature-row">
            <div className="feature-card ranking"><div className="tiny-avatar-stack"><span /><span /><span /></div><strong>Ranking</strong></div>
            <div className="feature-card cp"><div className="tiny-avatar-stack"><span /><span /></div><strong>CP</strong><Heart className="heart-icon" fill="currentColor" /></div>
          </div>

          <section className="room-grid" aria-label="Voice rooms">
            {rooms.map((room) => (
              <article className={`room-card ${room.theme}`} key={room.id} onClick={() => openRoom(room)}>
                {room.image ? <img src={room.image} alt="" /> : <div className="empty-room" />}
                <div className="card-frame" />
                <div className="card-badges">
                  <span className="level"><Crown size={13} fill="currentColor" />{room.id}</span>
                  <span className="id-badge">ID {room.id === 1 ? "3337333" : room.id === 2 ? "480000" : room.id === 3 ? "3484762" : "450000"}</span>
                  <span className="coin">◆ {room.id === 1 ? "1500" : room.id === 2 ? "1196" : room.id === 3 ? "887" : "864"}</span>
                </div>
                <div className="listener"><Volume2 size={16} /> <span>{room.listeners}</span></div>
                <div className="seats-badge"><b>{room.seats}</b><span>{room.name}</span></div>
                <button className={`like-button ${liked[room.id] ? "liked" : ""}`} onClick={(e) => { e.stopPropagation(); setLiked({ ...liked, [room.id]: !liked[room.id] }); }} aria-label="React">
                  <Heart size={22} fill={liked[room.id] ? "currentColor" : "none"} />
                </button>
              </article>
            ))}
          </section>
        </main>
      ) : (
        <main className="other-page">
          <h1>{tab}</h1>
          <p>{tab === "Games" ? "Games and party activities" : tab === "Messages" ? "No new messages" : "Your profile and wallet"}</p>
          {tab === "Messages" && <button className="start-chat"><MessageCircle size={20} /> Start a conversation</button>}
        </main>
      )}

      <nav className="bottom-nav" aria-label="Main navigation">
        {[
          ["Room", Crown],
          ["Games", Gamepad2],
          ["Moments", Grid2X2],
          ["Messages", MessageCircle],
          ["Me", User]
        ].map(([label, Icon]) => (
          <button key={label} className={tab === label ? "active" : ""} onClick={() => setTab(label)}>
            <span className="nav-icon"><Icon size={23} fill={label === "Room" ? "currentColor" : "none"} /></span>
            <span>{label}</span>
          </button>
        ))}
      </nav>

      {selectedRoom && (
        <div className="room-overlay" role="dialog" aria-modal="true">
          <div className="room-view">
            <header>
              <button onClick={() => setSelectedRoom(null)} aria-label="Close"><X size={24} /></button>
              <div><strong>{selectedRoom.name}</strong><span><Users size={14} /> {selectedRoom.listeners || 1} online</span></div>
              <button aria-label="Share"><Share2 size={22} /></button>
            </header>
            <div className="voice-stage">
              {Array.from({ length: 10 }).map((_, i) => (
                <button className={`seat ${i < 2 ? "occupied" : i === 2 ? "host" : ""}`} key={i}>
                  {i < 5 ? <img src={`https://i.pravatar.cc/160?img=${i + 12}`} alt="" /> : <Plus size={20} />}
                  <span>{i === 0 ? "Host" : i < 5 ? `User ${i + 1}` : "Seat"}</span>
                  {i === 0 && <Crown className="seat-crown" size={15} fill="currentColor" />}
                </button>
              ))}
            </div>
            <div className="room-chat">
              <span>Welcome to {selectedRoom.name}</span>
              <span>🎁 Gift event is live</span>
            </div>
            <footer>
              <button className="mic-button" onClick={() => setMuted(!muted)}>{muted ? <MicOff /> : <Mic />}</button>
              <button className="gift-button"><Gift /> Gift</button>
              <button className="chat-button"><MessageCircle /> Chat</button>
            </footer>
          </div>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
