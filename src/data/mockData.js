// ─── Mock Data ────────────────────────────────────────────────────────────────
// All INR amounts in full rupees (no paise).

export const POLICY_PLANS = ['Endowment', 'Money Back', 'Term', 'ULIP', 'Jeevan Anand', 'Jeevan Labh', 'New Jeevan Shanti'];
export const LEAD_SOURCES = ['Referral', 'Walk-In', 'Social Media', 'Cold Call', 'Agent Network', 'Online Portal'];
export const DESIGNATIONS = ['MCA', 'BM Club', 'ZM Club', 'Direct'];
export const DEAL_STAGES = ['Proposal Submitted', 'Medical Verification', 'Premium Paid', 'Policy Bond Issued'];

export const initialAgents = [
  {
    id: 'A001', name: 'Rajesh Kumar Sharma', code: 'RKS2341', phone: '9876543210',
    email: 'rajesh.sharma@lic.co.in', designation: 'MCA',
    policiesTarget: 48, policiesAchieved: 42, totalPremium: 1850000,
    premiumTarget: 2500000, joinDate: '2018-04-01', city: 'Mumbai',
    club: 'Platinum Club', mcaStatus: 'Active',
    monthlyBreakdown: [
      { month: 'Apr', policies: 4, premium: 180000 },
      { month: 'May', policies: 5, premium: 220000 },
      { month: 'Jun', policies: 3, premium: 140000 },
      { month: 'Jul', policies: 4, premium: 175000 },
    ],
  },
  {
    id: 'A002', name: 'Priya Nair Menon', code: 'PNM4512', phone: '9845678901',
    email: 'priya.nair@lic.co.in', designation: 'MCA',
    policiesTarget: 36, policiesAchieved: 38, totalPremium: 2100000,
    premiumTarget: 2000000, joinDate: '2019-07-15', city: 'Chennai',
    club: 'Gold Club', mcaStatus: 'Active',
    monthlyBreakdown: [
      { month: 'Apr', policies: 3, premium: 190000 },
      { month: 'May', policies: 4, premium: 210000 },
      { month: 'Jun', policies: 5, premium: 240000 },
      { month: 'Jul', policies: 3, premium: 150000 },
    ],
  },
  {
    id: 'A003', name: 'Amit Singh Chauhan', code: 'ASC7823', phone: '9712345678',
    email: 'amit.singh@lic.co.in', designation: 'MCA',
    policiesTarget: 40, policiesAchieved: 28, totalPremium: 980000,
    premiumTarget: 1800000, joinDate: '2020-01-20', city: 'Delhi',
    club: 'Silver Club', mcaStatus: 'At Risk',
    monthlyBreakdown: [
      { month: 'Apr', policies: 2, premium: 90000 },
      { month: 'May', policies: 3, premium: 110000 },
      { month: 'Jun', policies: 2, premium: 95000 },
      { month: 'Jul', policies: 4, premium: 130000 },
    ],
  },
  {
    id: 'A004', name: 'Sunita Patel Joshi', code: 'SPJ9034', phone: '9632147896',
    email: 'sunita.patel@lic.co.in', designation: 'MCA',
    policiesTarget: 36, policiesAchieved: 36, totalPremium: 1620000,
    premiumTarget: 1600000, joinDate: '2017-10-05', city: 'Ahmedabad',
    club: 'Gold Club', mcaStatus: 'Active',
    monthlyBreakdown: [
      { month: 'Apr', policies: 4, premium: 160000 },
      { month: 'May', policies: 3, premium: 135000 },
      { month: 'Jun', policies: 4, premium: 170000 },
      { month: 'Jul', policies: 3, premium: 145000 },
    ],
  },
  {
    id: 'A005', name: 'Deepak Rao Kulkarni', code: 'DRK5678', phone: '9988776655',
    email: 'deepak.rao@lic.co.in', designation: 'BM Club',
    policiesTarget: 24, policiesAchieved: 21, totalPremium: 780000,
    premiumTarget: 1000000, joinDate: '2021-03-12', city: 'Pune',
    club: 'BM Club', mcaStatus: 'N/A',
    monthlyBreakdown: [
      { month: 'Apr', policies: 2, premium: 80000 },
      { month: 'May', policies: 3, premium: 110000 },
      { month: 'Jun', policies: 2, premium: 75000 },
      { month: 'Jul', policies: 2, premium: 85000 },
    ],
  },
  {
    id: 'A006', name: 'Kavitha Reddy Naidu', code: 'KRN3401', phone: '8877665544',
    email: 'kavitha.reddy@lic.co.in', designation: 'ZM Club',
    policiesTarget: 30, policiesAchieved: 26, totalPremium: 1150000,
    premiumTarget: 1200000, joinDate: '2019-06-25', city: 'Hyderabad',
    club: 'ZM Club', mcaStatus: 'N/A',
    monthlyBreakdown: [
      { month: 'Apr', policies: 3, premium: 125000 },
      { month: 'May', policies: 2, premium: 95000 },
      { month: 'Jun', policies: 3, premium: 140000 },
      { month: 'Jul', policies: 2, premium: 110000 },
    ],
  },
  {
    id: 'A007', name: 'Manoj Kumar Tiwari', code: 'MKT6789', phone: '9123456789',
    email: 'manoj.tiwari@lic.co.in', designation: 'BM Club',
    policiesTarget: 20, policiesAchieved: 12, totalPremium: 430000,
    premiumTarget: 800000, joinDate: '2022-08-10', city: 'Lucknow',
    club: 'BM Club', mcaStatus: 'N/A',
    monthlyBreakdown: [
      { month: 'Apr', policies: 1, premium: 45000 },
      { month: 'May', policies: 2, premium: 90000 },
      { month: 'Jun', policies: 1, premium: 40000 },
      { month: 'Jul', policies: 1, premium: 50000 },
    ],
  },
  {
    id: 'A008', name: 'Anita Gupta Verma', code: 'AGV2219', phone: '9567891234',
    email: 'anita.gupta@lic.co.in', designation: 'Direct',
    policiesTarget: 18, policiesAchieved: 15, totalPremium: 520000,
    premiumTarget: 700000, joinDate: '2021-11-30', city: 'Jaipur',
    club: '-', mcaStatus: 'N/A',
    monthlyBreakdown: [
      { month: 'Apr', policies: 2, premium: 70000 },
      { month: 'May', policies: 1, premium: 45000 },
      { month: 'Jun', policies: 2, premium: 85000 },
      { month: 'Jul', policies: 2, premium: 90000 },
    ],
  },
  {
    id: 'A009', name: 'Suresh Babu Narayanan', code: 'SBN8823', phone: '9900112233',
    email: 'suresh.babu@lic.co.in', designation: 'ZM Club',
    policiesTarget: 28, policiesAchieved: 24, totalPremium: 890000,
    premiumTarget: 1100000, joinDate: '2018-09-18', city: 'Bangalore',
    club: 'ZM Club', mcaStatus: 'N/A',
    monthlyBreakdown: [
      { month: 'Apr', policies: 2, premium: 95000 },
      { month: 'May', policies: 3, premium: 120000 },
      { month: 'Jun', policies: 2, premium: 80000 },
      { month: 'Jul', policies: 2, premium: 95000 },
    ],
  },
  {
    id: 'A010', name: 'Rekha Iyer Krishnan', code: 'RIK4450', phone: '9445678012',
    email: 'rekha.iyer@lic.co.in', designation: 'Direct',
    policiesTarget: 15, policiesAchieved: 8, totalPremium: 290000,
    premiumTarget: 500000, joinDate: '2023-02-14', city: 'Coimbatore',
    club: '-', mcaStatus: 'N/A',
    monthlyBreakdown: [
      { month: 'Apr', policies: 1, premium: 40000 },
      { month: 'May', policies: 1, premium: 35000 },
      { month: 'Jun', policies: 1, premium: 45000 },
      { month: 'Jul', policies: 0, premium: 0 },
    ],
  },
];

export const initialLeads = [
  { id: 'L001', name: 'Vikram Malhotra', phone: '9811234567', email: 'vikram.m@gmail.com', plan: 'Jeevan Anand', sumAssured: 1000000, source: 'Referral', status: 'New', assignedAgent: 'A001', notes: 'Interested in 20-year endowment' },
  { id: 'L002', name: 'Meena Subramaniam', phone: '9922334455', email: 'meena.s@yahoo.com', plan: 'Money Back', sumAssured: 500000, source: 'Walk-In', status: 'Interested', assignedAgent: 'A002', notes: 'Wants quarterly payouts' },
  { id: 'L003', name: 'Arjun Khanna', phone: '9044556677', email: 'arjun.k@outlook.com', plan: 'Term', sumAssured: 5000000, source: 'Social Media', status: 'In-Progress', assignedAgent: 'A003', notes: 'Pure term, 30 years' },
  { id: 'L004', name: 'Divya Agarwal', phone: '9765432109', email: 'divya.a@gmail.com', plan: 'ULIP', sumAssured: 2000000, source: 'Agent Network', status: 'New', assignedAgent: 'A004', notes: 'High risk appetite, equity ULIP' },
  { id: 'L005', name: 'Ravi Shankar Pillai', phone: '9654321098', email: 'ravi.p@gmail.com', plan: 'Endowment', sumAssured: 750000, source: 'Cold Call', status: 'Interested', assignedAgent: 'A001', notes: 'Needs policy for home loan security' },
  { id: 'L006', name: 'Nisha Kapoor Mehta', phone: '9543210987', email: 'nisha.k@gmail.com', plan: 'Jeevan Labh', sumAssured: 1500000, source: 'Referral', status: 'In-Progress', assignedAgent: 'A005', notes: '20-year plan, daughter education goal' },
  { id: 'L007', name: 'Sanjay Dubey', phone: '9432109876', email: 'sanjay.d@gmail.com', plan: 'New Jeevan Shanti', sumAssured: 3000000, source: 'Online Portal', status: 'New', assignedAgent: 'A006', notes: 'Immediate annuity, retirement planning' },
  { id: 'L008', name: 'Pooja Bhatt Sharma', phone: '9321098765', email: 'pooja.b@gmail.com', plan: 'Money Back', sumAssured: 400000, source: 'Walk-In', status: 'Interested', assignedAgent: 'A007', notes: 'Short term 15-year plan' },
  { id: 'L009', name: 'Kiran Bedi Nair', phone: '9210987654', email: 'kiran.b@gmail.com', plan: 'ULIP', sumAssured: 1000000, source: 'Social Media', status: 'In-Progress', assignedAgent: 'A002', notes: 'Balanced fund preference' },
  { id: 'L010', name: 'Harish Chandra Gupta', phone: '9109876543', email: 'harish.g@gmail.com', plan: 'Term', sumAssured: 7500000, source: 'Cold Call', status: 'New', assignedAgent: 'A008', notes: 'High coverage, young professional' },
  { id: 'L011', name: 'Lakshmi Prasad', phone: '9012345678', email: 'lakshmi.p@gmail.com', plan: 'Endowment', sumAssured: 600000, source: 'Referral', status: 'Interested', assignedAgent: 'A009', notes: 'Traditional plan preferred' },
  { id: 'L012', name: 'Rohit Bansal Chadha', phone: '8987654321', email: 'rohit.b@gmail.com', plan: 'Jeevan Anand', sumAssured: 2500000, source: 'Agent Network', status: 'In-Progress', assignedAgent: 'A001', notes: 'Whole life combination plan' },
  { id: 'L013', name: 'Sarita Yadav Singh', phone: '8876543210', email: 'sarita.y@gmail.com', plan: 'Money Back', sumAssured: 300000, source: 'Walk-In', status: 'New', assignedAgent: 'A010', notes: 'Small ticket, rural customer' },
  { id: 'L014', name: 'Nikhil Aggarwal', phone: '8765432109', email: 'nikhil.a@gmail.com', plan: 'ULIP', sumAssured: 5000000, source: 'Online Portal', status: 'Interested', assignedAgent: 'A004', notes: 'Large premium ULIP investment' },
  { id: 'L015', name: 'Geeta Mahajan Rao', phone: '8654321098', email: 'geeta.m@gmail.com', plan: 'New Jeevan Shanti', sumAssured: 2000000, source: 'Referral', status: 'In-Progress', assignedAgent: 'A006', notes: 'Deferred annuity for retirement' },
];

export const initialContacts = [
  {
    id: 'C001', leadId: null, name: 'Farhan Akhtar Siddiqui', phone: '9700011223',
    email: 'farhan.a@gmail.com', plan: 'Jeevan Anand', sumAssured: 1500000,
    annualPremium: 85000, agentId: 'A001', convertedDate: '2024-01-15',
    address: '42 MG Road, Mumbai, Maharashtra - 400001',
  },
  {
    id: 'C002', leadId: null, name: 'Sneha Pillai Krishnan', phone: '9600122334',
    email: 'sneha.p@gmail.com', plan: 'Endowment', sumAssured: 800000,
    annualPremium: 42000, agentId: 'A002', convertedDate: '2024-02-20',
    address: '15 Anna Salai, Chennai, Tamil Nadu - 600002',
  },
  {
    id: 'C003', leadId: null, name: 'Ajay Devgn Sharma', phone: '9500233445',
    email: 'ajay.d@gmail.com', plan: 'Money Back', sumAssured: 600000,
    annualPremium: 35000, agentId: 'A003', convertedDate: '2024-03-10',
    address: '88 Connaught Place, New Delhi - 110001',
  },
];

export const initialDeals = [
  {
    id: 'D001', contactId: 'C001', contactName: 'Farhan Akhtar Siddiqui',
    plan: 'Jeevan Anand', sumAssured: 1500000, annualPremium: 85000,
    agentId: 'A001', agentName: 'Rajesh Kumar Sharma',
    stage: 'Policy Bond Issued', createdDate: '2024-01-15', updatedDate: '2024-02-28',
  },
  {
    id: 'D002', contactId: 'C002', contactName: 'Sneha Pillai Krishnan',
    plan: 'Endowment', sumAssured: 800000, annualPremium: 42000,
    agentId: 'A002', agentName: 'Priya Nair Menon',
    stage: 'Premium Paid', createdDate: '2024-02-20', updatedDate: '2024-03-15',
  },
  {
    id: 'D003', contactId: 'C003', contactName: 'Ajay Devgn Sharma',
    plan: 'Money Back', sumAssured: 600000, annualPremium: 35000,
    agentId: 'A003', agentName: 'Amit Singh Chauhan',
    stage: 'Medical Verification', createdDate: '2024-03-10', updatedDate: '2024-03-18',
  },
  {
    id: 'D004', contactId: null, contactName: 'Balaji Venkatesh',
    plan: 'Term', sumAssured: 10000000, annualPremium: 22000,
    agentId: 'A004', agentName: 'Sunita Patel Joshi',
    stage: 'Proposal Submitted', createdDate: '2024-03-22', updatedDate: '2024-03-22',
  },
  {
    id: 'D005', contactId: null, contactName: 'Poornima Devi Reddy',
    plan: 'ULIP', sumAssured: 2000000, annualPremium: 120000,
    agentId: 'A002', agentName: 'Priya Nair Menon',
    stage: 'Medical Verification', createdDate: '2024-03-05', updatedDate: '2024-03-20',
  },
  {
    id: 'D006', contactId: null, contactName: 'Tushar Kapoor Singh',
    plan: 'Jeevan Labh', sumAssured: 1200000, annualPremium: 65000,
    agentId: 'A005', agentName: 'Deepak Rao Kulkarni',
    stage: 'Premium Paid', createdDate: '2024-02-14', updatedDate: '2024-03-10',
  },
  {
    id: 'D007', contactId: null, contactName: 'Sangeeta Mishra',
    plan: 'New Jeevan Shanti', sumAssured: 3000000, annualPremium: 180000,
    agentId: 'A001', agentName: 'Rajesh Kumar Sharma',
    stage: 'Proposal Submitted', createdDate: '2024-03-25', updatedDate: '2024-03-25',
  },
  {
    id: 'D008', contactId: null, contactName: 'Ramesh Chand Agrawal',
    plan: 'Endowment', sumAssured: 500000, annualPremium: 28000,
    agentId: 'A006', agentName: 'Kavitha Reddy Naidu',
    stage: 'Policy Bond Issued', createdDate: '2024-01-30', updatedDate: '2024-03-01',
  },
];
