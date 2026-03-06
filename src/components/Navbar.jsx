import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, List, Kanban, PieChart, Plus, Bell, Search, User, Car } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="glass" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: '72px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 32px',
      zIndex: 1000,
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '48px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ 
            width: '40px', 
            height: '40px', 
            background: 'var(--accent-primary)', 
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            boxShadow: '0 4px 12px rgba(225, 29, 72, 0.25)'
          }}>
            <Car size={24} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontWeight: '800', fontSize: '18px', letterSpacing: '-0.5px', color: 'var(--text-primary)', lineHeight: '1' }}>LeadDrive</span>
            <span style={{ fontWeight: '600', fontSize: '10px', color: 'var(--accent-primary)', textTransform: 'uppercase', letterSpacing: '1px' }}>CRM Platform</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <List size={20} />
            <span>Leads</span>
          </NavLink>
          <NavLink to="/pipeline" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <Kanban size={20} />
            <span>Pipeline</span>
          </NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <PieChart size={20} />
            <span>Dashboard</span>
          </NavLink>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{ position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
          <input 
            type="text" 
            placeholder="Search leads, models..." 
            style={{ 
              paddingLeft: '42px', 
              width: '280px', 
              height: '44px',
              background: 'var(--bg-tertiary)', 
              border: '1.5px solid transparent',
              fontWeight: '500'
            }}
          />
        </div>
        
        <button style={{ 
          background: 'var(--accent-primary)', 
          color: 'white', 
          padding: '10px 20px', 
          display: 'flex', 
          alignItems: 'center', 
          gap: '10px',
          height: '44px',
          boxShadow: '0 4px 14px rgba(225, 29, 72, 0.2)'
        }}>
          <Plus size={20} strokeWidth={3} />
          <span>New Lead</span>
        </button>

        <div style={{ 
          width: '44px', 
          height: '44px', 
          borderRadius: '12px', 
          background: 'var(--bg-tertiary)', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          cursor: 'pointer',
          position: 'relative',
          transition: 'all 0.2s'
        }} className="icon-btn">
          <Bell size={22} color="var(--text-secondary)" />
          <div style={{ 
            position: 'absolute', 
            top: '12px', 
            right: '12px', 
            width: '10px', 
            height: '10px', 
            background: 'var(--accent-primary)', 
            borderRadius: '50%',
            border: '2.5px solid white'
          }}></div>
        </div>

        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '14px', 
          paddingLeft: '20px', 
          borderLeft: '2px solid var(--border-color)',
          cursor: 'pointer'
        }}>
          <div style={{ textAlign: 'right', display: 'none', dMdBlock: 'block' }}>
            <div style={{ fontSize: '14px', fontWeight: '700' }}>Aditya S.</div>
            <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', fontWeight: '600' }}>ADMIN</div>
          </div>
          <div style={{ 
            width: '44px', 
            height: '44px', 
            borderRadius: '12px', 
            background: 'linear-gradient(135deg, #FF4B2B 0%, #FF416C 100%)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(255, 75, 43, 0.2)'
          }}>
            <User size={22} color="white" />
          </div>
        </div>
      </div>

      <style>{`
        .nav-link {
          display: flex;
          alignItems: center;
          gap: 10px;
          padding: 10px 20px;
          border-radius: 12px;
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          transition: all 0.2s ease;
        }
        .nav-link:hover {
          color: var(--text-primary);
          background: var(--bg-tertiary);
        }
        .nav-link.active {
          color: var(--accent-primary);
          background: var(--accent-soft);
        }
        .icon-btn:hover {
          background: #E2E8F0;
        }
        @media (min-width: 1024px) {
          .dMdBlock { display: block !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
