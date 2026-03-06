export const LEAD_STATUS = {
  NEW: 'New',
  CONTACTED: 'Contacted',
  INTERESTED: 'Interested',
  TEST_DRIVE: 'Test Drive Scheduled',
  NEGOTIATION: 'Negotiation',
  WON: 'Closed Won',
  LOST: 'Closed Lost'
};

export const SOURCES = ['Facebook Ads', 'Google Ads', 'Website', 'Twitter', 'Offline Event'];
export const CAR_MODELS = ['Swift', 'Dzire', 'Brezza', 'Baleno', 'Ertiga', 'Grand Vitara'];
export const SALES_TEAM = ['Aditya S.', 'Priya R.', 'Vikram K.', 'Sneha P.'];

export const mockLeads = [
  {
    id: '1',
    name: 'Rahul Sharma',
    phone: '+91 98765 43210',
    email: 'rahul.s@example.com',
    city: 'Bangalore',
    carInterest: 'Grand Vitara',
    source: 'Facebook Ads',
    status: LEAD_STATUS.NEW,
    assignedTo: 'Aditya S.',
    lastContact: '2024-03-05',
    budget: '15-20 Lakhs',
    priority: 'High',
    timeline: [
      { date: '2024-03-05 10:00 AM', event: 'Lead generated via Facebook Ads', type: 'system' }
    ]
  },
  {
    id: '2',
    name: 'Anjali Gupta',
    phone: '+91 91234 56789',
    email: 'anjali.g@example.com',
    city: 'Mumbai',
    carInterest: 'Brezza',
    source: 'Google Ads',
    status: LEAD_STATUS.CONTACTED,
    assignedTo: 'Priya R.',
    lastContact: '2024-03-04',
    budget: '10-12 Lakhs',
    priority: 'Medium',
    timeline: [
      { date: '2024-03-04 11:30 AM', event: 'Initial call: Customer interested in ZXI variant', type: 'call' },
      { date: '2024-03-04 09:00 AM', event: 'Lead generated via Google Ads', type: 'system' }
    ]
  },
  {
    id: '3',
    name: 'Sandeep V.',
    phone: '+91 88888 77777',
    email: 'sandeep.v@example.com',
    city: 'Delhi',
    carInterest: 'Swift',
    source: 'Website',
    status: LEAD_STATUS.TEST_DRIVE,
    assignedTo: 'Vikram K.',
    lastContact: '2024-03-03',
    budget: '6-8 Lakhs',
    priority: 'High',
    timeline: [
      { date: '2024-03-03 04:00 PM', event: 'Test drive scheduled for March 7th', type: 'schedule' },
      { date: '2024-03-02 02:00 PM', event: 'Follow-up call: Confirmed interest', type: 'call' }
    ]
  },
  {
    id: '4',
    name: 'Karthik R.',
    phone: '+91 77777 66666',
    email: 'karthik.r@example.com',
    city: 'Chennai',
    carInterest: 'Ertiga',
    source: 'Offline Event',
    status: LEAD_STATUS.NEGOTIATION,
    assignedTo: 'Sneha P.',
    lastContact: '2024-03-01',
    budget: '12-15 Lakhs',
    priority: 'Medium',
    timeline: [
      { date: '2024-03-01 12:00 PM', event: 'Price negotiation started', type: 'negotiation' },
      { date: '2024-02-28 10:00 AM', event: 'Test drive completed', type: 'test-drive' }
    ]
  }
];
