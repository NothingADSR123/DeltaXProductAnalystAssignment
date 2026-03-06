import React from 'react';
import { 
  PieChart, Pie, Cell, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, Funnel, FunnelChart, LabelList
} from 'recharts';
import { 
  TrendingUp, TrendingDown, Users, PhoneCall, Calendar, Target, 
  ArrowUpRight, Download, Calendar as CalendarIcon, PieChart as PieChartIcon,
  ChevronRight, Activity
} from 'lucide-react';

const sourceData = [
  { name: 'Facebook Ads', value: 400, color: '#E11D48' },
  { name: 'Google Ads', value: 300, color: '#F43F5E' },
  { name: 'Direct Website', value: 200, color: '#FB7185' },
  { name: 'Offline Events', value: 100, color: '#FDA4AF' },
];

const funnelData = [
  { value: 1000, name: 'Total Leads', fill: '#E11D48' },
  { value: 800, name: 'Contacted', fill: '#F43F5E' },
  { value: 600, name: 'Qualified', fill: '#FB7185' },
  { value: 400, name: 'Test Drive', fill: '#FDA4AF' },
  { value: 200, name: 'Closed Won', fill: '#FECDD3' },
];

const performanceData = [
  { name: 'Aditya S.', leads: 45, won: 12 },
  { name: 'Priya R.', leads: 38, won: 10 },
  { name: 'Vikram K.', leads: 52, won: 15 },
  { name: 'Sneha P.', leads: 31, won: 8 },
];

const trendData = [
  { name: 'Mon', leads: 40 },
  { name: 'Tue', leads: 35 },
  { name: 'Wed', leads: 55 },
  { name: 'Thu', leads: 48 },
  { name: 'Fri', leads: 70 },
  { name: 'Sat', leads: 65 },
  { name: 'Sun', leads: 45 },
];

const Dashboard = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
             <Activity size={20} color="var(--accent-primary)" strokeWidth={2.5} />
             <span style={{ color: 'var(--accent-primary)', fontWeight: '800', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>Management Console</span>
          </div>
          <h1 style={{ fontSize: '32px', fontWeight: '800', letterSpacing: '-1px', color: 'var(--text-primary)' }}>Sales Performance</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px', fontWeight: '500' }}>Strategic insights for HSR Motors operations.</p>
        </div>
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <div className="card" style={{ padding: '8px 20px', display: 'flex', alignItems: 'center', gap: '12px', background: 'white', borderRadius: '12px', height: '48px' }}>
            <CalendarIcon size={18} color="var(--text-tertiary)" strokeWidth={2.5} />
            <span style={{ fontSize: '14px', fontWeight: '700' }}>Past 30 Days</span>
            <ChevronRight size={16} color="var(--text-tertiary)" strokeWidth={2.5} />
          </div>
          <button style={{ border: '1.5px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)', padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '10px', height: '48px' }}>
            <Download size={18} />
            <span>Generate Report</span>
          </button>
        </div>
      </div>

      {/* Metric Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
        <MetricCard title="Total Leads Today" value="24" trend="+12.5%" up={true} icon={<Users color="var(--accent-primary)" />} />
        <MetricCard title="Leads Conversion" value="18.5%" trend="+2.4%" up={true} icon={<Target color="var(--accent-primary)" />} />
        <MetricCard title="Pending Follow-ups" value="12" trend="-4" up={false} icon={<PhoneCall color="var(--accent-primary)" />} />
        <MetricCard title="Test Drives Set" value="42" trend="+8.2%" up={true} icon={<CalendarIcon color="var(--accent-primary)" />} />
      </div>

      {/* Main Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '800' }}>Inbound Lead Velocity</h3>
            <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--accent-primary)', background: 'var(--accent-soft)', padding: '4px 10px', borderRadius: '8px' }}>WEEKLY GAIN: +15%</span>
          </div>
          <div style={{ height: '320px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-primary)" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="var(--accent-primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 13, fontWeight: 600 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 13, fontWeight: 600 }} dx={-10} />
                <Tooltip 
                  contentStyle={{ background: 'white', border: '1.5px solid var(--border-color)', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  itemStyle={{ color: 'var(--text-primary)', fontWeight: 700 }}
                  labelStyle={{ fontWeight: 800, color: 'var(--accent-primary)', marginBottom: '4px' }}
                />
                <Area type="monotone" dataKey="leads" stroke="var(--accent-primary)" strokeWidth={4} fillOpacity={1} fill="url(#colorLeads)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '800' }}>Team Conversion Audit</h3>
            <div style={{ display: 'flex', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: '700' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--bg-tertiary)' }}></div>
                    TOTAL LEADS
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: '700' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-primary)' }}></div>
                    WON DEALS
                </div>
            </div>
          </div>
          <div style={{ height: '320px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 13, fontWeight: 600 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 13, fontWeight: 600 }} dx={-10} />
                <Tooltip 
                   contentStyle={{ background: 'white', border: '1.5px solid var(--border-color)', borderRadius: '12px' }}
                />
                <Bar dataKey="leads" fill="#E2E8F0" radius={[6, 6, 0, 0]} barSize={24} />
                <Bar dataKey="won" fill="var(--accent-primary)" radius={[6, 6, 0, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(350px, 450px) 1fr', gap: '32px' }}>
        <div className="card">
          <h3 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '24px' }}>Attribution Channels</h3>
          <div style={{ height: '320px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <ResponsiveContainer width="100%" height="220px">
              <PieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={95}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ background: 'white', border: '1.5px solid var(--border-color)', borderRadius: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '32px' }}>
              {sourceData.map(item => (
                <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'var(--bg-tertiary)', padding: '10px 14px', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '4px', background: item.color }}></div>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ color: 'var(--text-primary)', fontSize: '12px', fontWeight: '800' }}>{item.value}</span>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '10px', fontWeight: '600', textTransform: 'uppercase' }}>{item.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '32px' }}>Sales Journey Conversion</h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <FunnelChart>
                <Tooltip 
                   contentStyle={{ background: 'white', border: '1.5px solid var(--border-color)', borderRadius: '12px' }}
                />
                <Funnel
                  dataKey="value"
                  data={funnelData}
                  isAnimationActive
                  labelLine={false}
                >
                  <LabelList position="right" fill="var(--text-primary)" stroke="none" dataKey="name" fontStyle={{ fontWeight: '700', fontSize: '13px' }} />
                </Funnel>
              </FunnelChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

const MetricCard = ({ title, value, trend, up, icon }) => (
  <div className="card metric-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px', transition: 'all 0.2s', border: '1.5px solid transparent' }} >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'var(--accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {React.cloneElement(icon, { size: 24, strokeWidth: 2.5 })}
      </div>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '4px', 
        fontSize: '12px', 
        fontWeight: '800', 
        color: up ? '#10B981' : '#E11D48',
        background: up ? 'rgba(16, 185, 129, 0.08)' : 'rgba(225, 29, 72, 0.08)',
        padding: '4px 10px',
        borderRadius: '10px'
      }}>
        {up ? <TrendingUp size={14} strokeWidth={3} /> : <TrendingDown size={14} strokeWidth={3} />}
        {trend}
      </div>
    </div>
    <div>
      <div style={{ fontSize: '32px', fontWeight: '900', color: 'var(--text-primary)', letterSpacing: '-0.5px' }}>{value}</div>
      <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '4px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{title}</div>
    </div>
    <style>{`
        .metric-card:hover {
            border-color: var(--accent-primary) !important;
            transform: translateY(-4px);
        }
    `}</style>
  </div>
);

export default Dashboard;
