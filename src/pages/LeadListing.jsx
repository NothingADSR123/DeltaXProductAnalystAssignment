import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, Filter, Plus, MoreVertical, Phone, Eye, 
  ChevronDown, ArrowUpDown, Calendar, User, Tag, Download,
  FilterX, Car
} from 'lucide-react';
import { mockLeads, LEAD_STATUS, SOURCES, SALES_TEAM, CAR_MODELS } from '../data/mockData';

const StatusBadge = ({ status }) => {
  const getStatusStyles = (status) => {
    switch (status) {
      case LEAD_STATUS.NEW:
        return { bg: 'rgba(14, 165, 233, 0.1)', color: 'var(--status-new)' };
      case LEAD_STATUS.CONTACTED:
        return { bg: 'rgba(99, 102, 241, 0.1)', color: 'var(--status-contacted)' };
      case LEAD_STATUS.INTERESTED:
        return { bg: 'rgba(217, 70, 239, 0.1)', color: 'var(--status-interested)' };
      case LEAD_STATUS.TEST_DRIVE:
        return { bg: 'rgba(244, 63, 94, 0.1)', color: 'var(--status-test-drive)' };
      case LEAD_STATUS.NEGOTIATION:
        return { bg: 'rgba(245, 158, 11, 0.1)', color: 'var(--status-negotiation)' };
      case LEAD_STATUS.WON:
        return { bg: 'rgba(16, 185, 129, 0.1)', color: 'var(--status-won)' };
      case LEAD_STATUS.LOST:
        return { bg: 'rgba(100, 116, 139, 0.1)', color: 'var(--status-lost)' };
      default:
        return { bg: 'var(--bg-tertiary)', color: 'var(--text-secondary)' };
    }
  };

  const styles = getStatusStyles(status);
  return (
    <span className="badge" style={{ backgroundColor: styles.bg, color: styles.color, fontSize: '11px' }}>
      {status}
    </span>
  );
};

const LeadListing = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sourceFilter, setSourceFilter] = useState('All');

  const filteredLeads = mockLeads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          lead.phone.includes(searchTerm);
    const matchesStatus = statusFilter === 'All' || lead.status === statusFilter;
    const matchesSource = sourceFilter === 'All' || lead.source === sourceFilter;
    return matchesSearch && matchesStatus && matchesSource;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
             <Tag size={20} color="var(--accent-primary)" strokeWidth={2.5} />
             <span style={{ color: 'var(--accent-primary)', fontWeight: '800', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>Sales Terminal</span>
          </div>
          <h1 style={{ fontSize: '32px', fontWeight: '800', letterSpacing: '-1px', color: 'var(--text-primary)' }}>Lead Pipeline</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px', fontWeight: '500' }}>Efficiently manage and track HSR Motors prospects.</p>
        </div>
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <button style={{ background: 'white', border: '1.5px solid var(--border-color)', color: 'var(--text-primary)', padding: '10px 18px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Download size={18} />
            <span>Export CSV</span>
          </button>
          <button style={{ background: 'var(--accent-primary)', color: 'white', padding: '10px 22px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Plus size={20} strokeWidth={3} />
            <span>Add New Lead</span>
          </button>
        </div>
      </div>

      <div className="card" style={{ padding: '24px', display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, position: 'relative', minWidth: '300px' }}>
          <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
          <input 
            type="text" 
            placeholder="Search by customer name, phone or email..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: '100%', paddingLeft: '48px', height: '48px', background: 'var(--bg-tertiary)', border: '1.5px solid transparent' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ width: '180px' }}>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ height: '48px' }}>
              <option value="All">All Statuses</option>
              {Object.values(LEAD_STATUS).map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>

          <div style={{ width: '180px' }}>
            <select value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)} style={{ height: '48px' }}>
              <option value="All">All Sources</option>
              {SOURCES.map(source => (
                <option key={source} value={source}>{source}</option>
              ))}
            </select>
          </div>
          
          <button style={{ 
            border: '1.5px solid var(--border-color)', 
            background: 'white', 
            color: 'var(--text-primary)', 
            width: '48px', 
            height: '48px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            borderRadius: '12px'
          }} title="Reset Filters">
            <FilterX size={20} />
          </button>
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden', borderRadius: '20px' }}>
        <table className="premium-table">
          <thead>
            <tr>
              <th>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  Customer <ArrowUpDown size={14} />
                </div>
              </th>
              <th>Phone Number</th>
              <th>Priority</th>
              <th>Interest</th>
              <th>Source</th>
              <th>Current Status</th>
              <th>Last Contact</th>
              <th style={{ textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredLeads.map((lead) => (
              <tr key={lead.id} className="table-row">
                <td>
                  <div style={{ fontWeight: '700', fontSize: '15px' }}>{lead.name}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', fontWeight: '600', marginTop: '2px' }}>ID: #40{lead.id}</div>
                </td>
                <td style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>{lead.phone}</td>
                <td>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '4px',
                    color: lead.priority === 'High' ? '#E11D48' : '#D97706',
                    background: lead.priority === 'High' ? 'rgba(225, 29, 72, 0.08)' : 'rgba(217, 119, 6, 0.08)',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    fontSize: '11px',
                    fontWeight: '800',
                    width: 'fit-content'
                  }}>
                    {lead.priority}
                  </div>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600' }}>
                    <Car size={16} color="var(--text-tertiary)" />
                    <span>{lead.carInterest}</span>
                  </div>
                </td>
                <td style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>{lead.source}</td>
                <td><StatusBadge status={lead.status} /></td>
                <td style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '500' }}>{lead.lastContact}</td>
                <td>
                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                    <button 
                      onClick={() => navigate(`/lead/${lead.id}`)}
                      style={{ background: 'var(--accent-soft)', color: 'var(--accent-primary)', padding: '8px', borderRadius: '10px' }}
                      title="View Profile"
                    >
                      <Eye size={20} />
                    </button>
                    <button 
                      style={{ background: 'rgba(16, 185, 129, 0.08)', color: '#10B981', padding: '8px', borderRadius: '10px' }}
                      title="Initiate Call"
                    >
                      <Phone size={20} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredLeads.length === 0 && (
          <div style={{ padding: '64px', textAlign: 'center' }}>
            <div style={{ background: 'var(--bg-tertiary)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <Search size={32} color="var(--text-tertiary)" />
            </div>
            <h3 style={{ fontWeight: '700', marginBottom: '8px' }}>No matches found</h3>
            <p style={{ color: 'var(--text-tertiary)' }}>Try adjusting your search or filters to find what you're looking for.</p>
          </div>
        )}
      </div>

      <style>{`
        .table-row {
          transition: all 0.2s ease;
        }
        .table-row:hover {
          background-color: #FDF2F2 !important; /* Extremely light red hint */
        }
        select {
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2364748B' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 16px center;
          padding-right: 48px;
        }
      `}</style>
    </div>
  );
};

export default LeadListing;
