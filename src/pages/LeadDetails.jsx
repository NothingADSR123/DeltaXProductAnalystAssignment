import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Phone, MessageCircle, Calendar, Edit3, 
  MapPin, Mail, Tag, DollarSign, Clock, Send, Plus, 
  ChevronDown, CheckCircle, Smartphone, AlertCircle,
  MoreVertical, Car, Map
} from 'lucide-react';
import { mockLeads, LEAD_STATUS } from '../data/mockData';

const LeadDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const lead = mockLeads.find(l => l.id === id) || mockLeads[0];
  const [currentStatus, setCurrentStatus] = useState(lead.status);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <button 
          onClick={() => navigate('/')}
          style={{ background: 'white', border: '1.5px solid var(--border-color)', width: '48px', height: '48px', borderRadius: '12px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <ArrowLeft size={20} strokeWidth={2.5} />
        </button>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <h1 style={{ fontSize: '28px', fontWeight: '800', letterSpacing: '-0.5px' }}>{lead.name}</h1>
            <span className="badge" style={{ background: 'var(--accent-soft)', color: 'var(--accent-primary)', fontSize: '11px' }}>ID: #40{lead.id}</span>
            <div style={{ 
              fontSize: '11px', 
              background: 'rgba(14, 165, 233, 0.08)', 
              color: 'var(--status-new)', 
              padding: '4px 10px', 
              borderRadius: '6px',
              fontWeight: '800',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              textTransform: 'uppercase'
            }}>
              <CheckCircle size={14} strokeWidth={3} />
              Auto-assigned: {lead.source.split(' ')[0]} Specialist
            </div>
          </div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '15px', marginTop: '4px', fontWeight: '500' }}>
            Lead created on {lead.timeline[lead.timeline.length - 1].date}
          </div>
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', gap: '16px' }}>
          <div style={{ position: 'relative' }}>
            <select 
              value={currentStatus} 
              onChange={(e) => setCurrentStatus(e.target.value)}
              style={{ 
                padding: '12px 48px 12px 16px', 
                fontWeight: '700', 
                color: 'var(--accent-primary)', 
                borderColor: 'var(--accent-primary)', 
                background: 'var(--accent-soft)',
                height: '48px',
                width: 'auto'
              }}
            >
              {Object.values(LEAD_STATUS).map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
            <ChevronDown size={18} strokeWidth={2.5} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--accent-primary)' }} />
          </div>
          
          <button style={{ background: 'var(--accent-primary)', color: 'white', padding: '12px 24px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '10px', height: '48px', boxShadow: '0 4px 14px rgba(225, 29, 72, 0.2)' }}>
            <Edit3 size={18} />
            <span>Edit Profile</span>
          </button>
        </div>
      </div>

      {/* Automation Alerts */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ 
          background: '#FEF2F2', 
          border: '1.5px solid #FEE2E2', 
          padding: '16px 20px', 
          borderRadius: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          color: '#B91C1C',
          boxShadow: '0 2px 4px rgba(185, 28, 28, 0.05)'
        }}>
          <AlertCircle size={24} />
          <div style={{ fontSize: '15px' }}>
            <strong style={{ fontWeight: '800' }}>Follow-up Overdue:</strong> This lead has not been contacted for more than 24 hours. Contact now to maintain conversion potential!
          </div>
        </div>

        {lead.id === '1' && (
          <div style={{ 
            background: '#FFFBEB', 
            border: '1.5px solid #FEF3C7', 
            padding: '16px 20px', 
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            color: '#D97706',
             boxShadow: '0 2px 4px rgba(217, 119, 6, 0.05)'
          }}>
            <MessageCircle size={24} />
            <div style={{ fontSize: '15px' }}>
              <strong style={{ fontWeight: '800' }}>Potential Duplicate:</strong> Multiple leads found with phone number {lead.phone}. 
              <span style={{ textDecoration: 'underline', fontWeight: '700', marginLeft: '12px', cursor: 'pointer' }}>Resolve Duplicates</span>
            </div>
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(360px, 400px) 1fr', gap: '32px' }}>
        {/* Left Section: Customer Information */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="card">
            <h3 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '24px', borderBottom: '1.5px solid var(--border-color)', paddingBottom: '16px', color: 'var(--text-primary)' }}>Customer Profile</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <InfoItem icon={<Smartphone size={18} />} label="Primary Phone" value={lead.phone} />
              <InfoItem icon={<Mail size={18} />} label="Email Address" value={lead.email} />
              <InfoItem icon={<MapPin size={18} />} label="Current City" value={lead.city} />
              <InfoItem icon={<Tag size={18} />} label="Acquired From" value={lead.source} />
              <InfoItem icon={<Car size={18} />} label="Interest Model" value={lead.carInterest} />
              <InfoItem icon={<DollarSign size={18} />} label="Target Budget" value={lead.budget} />
            </div>

            <div style={{ marginTop: '32px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <button style={{ width: '100%', background: 'rgba(16, 185, 129, 0.08)', color: '#10B981', padding: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', fontSize: '14px' }}>
                <Phone size={20} strokeWidth={2.5} />
                Call
              </button>
              <button style={{ width: '100%', background: 'rgba(59, 130, 246, 0.08)', color: '#2563EB', padding: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', fontSize: '14px' }}>
                <MessageCircle size={20} strokeWidth={2.5} />
                SMS
              </button>
            </div>
             <button style={{ marginTop: '16px', width: '100%', background: '#25D366', color: 'white', padding: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', fontSize: '14px', boxShadow: '0 4px 12px rgba(37, 211, 102, 0.25)' }}>
                <MessageCircle size={20} strokeWidth={2.5} />
                WhatsApp Message
              </button>
          </div>

          <div className="card">
            <h3 style={{ fontSize: '16px', fontWeight: '800', marginBottom: '20px', borderBottom: '1.5px solid var(--border-color)', paddingBottom: '12px' }}>Operational Actions</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <ActionButton icon={<Calendar size={20} />} label="Schedule Drive" />
              <ActionButton icon={<Edit3 size={20} />} label="New Note" />
              <ActionButton icon={<Tag size={20} />} label="Assign Task" />
              <ActionButton icon={<Plus size={20} />} label="Documents" />
            </div>
          </div>
        </div>

        {/* Right Section: Timeline of Interaction */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', borderBottom: '1.5px solid var(--border-color)', paddingBottom: '20px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '800' }}>Interaction History</h3>
              <button style={{ color: 'var(--accent-primary)', background: 'var(--accent-soft)', padding: '10px 18px', fontSize: '13px', fontWeight: '700', borderRadius: '10px' }}>
                + Record Log
              </button>
            </div>

            <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '32px', paddingLeft: '8px' }}>
              <div style={{ position: 'absolute', left: '23px', top: '10px', bottom: '10px', width: '2px', background: 'var(--border-color)', borderStyle: 'dashed' }}></div>
              
              {lead.timeline.map((item, index) => (
                <div key={index} style={{ display: 'flex', gap: '24px', position: 'relative', zIndex: 1 }}>
                  <div style={{ 
                    width: '32px', 
                    height: '32px', 
                    borderRadius: '10px', 
                    background: item.type === 'system' ? 'var(--bg-tertiary)' : 'var(--accent-primary)', 
                    border: '3px solid white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                  }}>
                    {item.type === 'call' && <Phone size={14} color="white" />}
                    {item.type === 'schedule' && <Calendar size={14} color="white" />}
                    {item.type === 'system' && <Clock size={14} color="var(--text-tertiary)" />}
                  </div>
                  
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span style={{ fontWeight: '800', fontSize: '15px', color: 'var(--text-primary)' }}>{item.event}</span>
                      <span style={{ fontSize: '12px', color: 'var(--text-tertiary)', fontWeight: '600' }}>{item.date.toUpperCase()}</span>
                    </div>
                    {item.type === 'call' && (
                      <div style={{ color: 'var(--text-secondary)', fontSize: '14px', background: 'var(--bg-tertiary)', padding: '16px', borderRadius: '12px', marginTop: '10px', lineHeight: '1.6', borderLeft: '4px solid var(--accent-primary)' }}>
                        Prospect is keen on the <strong>Maruti Suzuki Grand Vitara Zeta</strong> variant. Mentioned a preference for Nexa Blue. Needs credit approval assistance for 5-year tenure.
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 'auto', paddingTop: '32px' }}>
              <div style={{ background: 'var(--bg-tertiary)', borderRadius: '16px', padding: '12px', display: 'flex', gap: '12px', border: '1.5px solid var(--border-color)' }}>
                <input 
                  type="text" 
                  placeholder="Draft a quick note or internal memo..." 
                  style={{ flex: 1, background: 'transparent', border: 'none', padding: '4px 8px' }} 
                />
                <button style={{ background: 'var(--accent-primary)', color: 'white', padding: '12px', borderRadius: '12px', boxShadow: '0 4px 10px rgba(225, 29, 72, 0.2)' }}>
                  <Send size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const InfoItem = ({ icon, label, value }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
    <div style={{ color: 'var(--accent-primary)', background: 'var(--accent-soft)', width: '38px', height: '38px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</div>
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <span style={{ fontSize: '11px', color: 'var(--text-tertiary)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</span>
      <span style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)' }}>{value}</span>
    </div>
  </div>
);

const ActionButton = ({ icon, label }) => (
  <button style={{ 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: '10px', 
    background: 'white', 
    border: '1.5px solid var(--border-color)', 
    padding: '20px', 
    borderRadius: '16px',
    color: 'var(--text-secondary)',
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
  }} className="quick-action">
    <div className="icon-wrapper" style={{ transition: 'all 0.2s' }}>{icon}</div>
    <span style={{ fontSize: '12px', fontWeight: '700' }}>{label}</span>
    <style>{`
      .quick-action:hover {
        border-color: var(--accent-primary);
        color: var(--accent-primary);
        background: var(--accent-soft);
        transform: translateY(-2px);
      }
      .quick-action:hover .icon-wrapper {
        transform: scale(1.1);
      }
    `}</style>
  </button>
);

export default LeadDetails;
