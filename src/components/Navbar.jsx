import React from 'react';
import { BookOpen, User, LogOut, LayoutDashboard, Search } from 'lucide-react';

const Navbar = ({ user, setUser, setPage }) => {
  return (
    <nav className="glass" style={{ position: 'sticky', top: 0, zIndex: 100, padding: '1rem 0' }}>
      <div className="container flex-between">
        <div className="flex-between" style={{ gap: '0.5rem', cursor: 'pointer' }} onClick={() => setPage('home')}>
          <div style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))', padding: '0.5rem', borderRadius: '10px' }}>
            <BookOpen size={24} color="white" />
          </div>
          <h1 className="gradient-text" style={{ fontSize: '1.5rem' }}>LuminaLMS</h1>
        </div>

        <div className="flex-between" style={{ gap: '2rem' }}>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              placeholder="Search courses..." 
              style={{ 
                background: 'var(--surface)', 
                border: '1px solid var(--border)', 
                color: 'white', 
                padding: '0.6rem 1rem 0.6rem 2.5rem', 
                borderRadius: '20px',
                width: '300px',
                outline: 'none'
              }}
            />
          </div>

          <div className="flex-between" style={{ gap: '1rem' }}>
            <button className="btn-outline btn" onClick={() => setPage('dashboard')}>
              <LayoutDashboard size={18} />
              Dashboard
            </button>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: '1rem', borderLeft: '1px solid var(--border)', paddingLeft: '1rem' }}>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>{user.name}</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user.role}</p>
              </div>
              <div style={{ background: 'var(--surface-light)', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center' }}>
                <User size={20} />
              </div>
              <button 
                className="btn" 
                style={{ color: 'var(--text-muted)', padding: '0.5rem' }}
                onClick={() => setUser(user.role === 'Student' ? { name: 'Dr. Sarah Smith', role: 'Instructor' } : { name: 'Alex Johnson', role: 'Student' })}
                title="Switch Role (Demo Only)"
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
