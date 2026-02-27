export const branchOptions = ['Bengaluru - Koramangala', 'Mumbai - Andheri', 'Delhi - CP'];

export const topMetrics = [
  { key: 'sales', title: 'Total Sales', value: 1284500, trend: '+12.4%', up: true, icon: 'IndianRupee' },
  { key: 'wasteCost', title: 'Predicted Waste Cost', value: 96500, trend: '-8.1%', up: false, icon: 'PiggyBank' },
  { key: 'wastePct', title: 'Waste Percentage', value: '6.2%', trend: '-1.3%', up: false, icon: 'Recycle' },
  { key: 'items', title: 'Total Items Sold', value: 24390, trend: '+9.8%', up: true, icon: 'UtensilsCrossed' },
];

export const monthlySalesTrend = [
  { month: 'Jan', sales: 740000, wasteCost: 85000 },
  { month: 'Feb', sales: 790000, wasteCost: 81000 },
  { month: 'Mar', sales: 845000, wasteCost: 78000 },
  { month: 'Apr', sales: 910000, wasteCost: 76000 },
  { month: 'May', sales: 980000, wasteCost: 72000 },
  { month: 'Jun', sales: 1040000, wasteCost: 68000 },
  { month: 'Jul', sales: 1100000, wasteCost: 65000 },
  { month: 'Aug', sales: 1210000, wasteCost: 62000 },
  { month: 'Sep', sales: 1284500, wasteCost: 60500 },
];

export const wasteVsRevenue = [
  { name: 'Week 1', waste: 18500, revenue: 262000 },
  { name: 'Week 2', waste: 15200, revenue: 276000 },
  { name: 'Week 3', waste: 14100, revenue: 289000 },
  { name: 'Week 4', waste: 13000, revenue: 301000 },
];

export const branchComparison = [
  { branch: 'BLR', wastePct: 5.8, sales: 482000 },
  { branch: 'MUM', wastePct: 6.5, sales: 433000 },
  { branch: 'DEL', wastePct: 6.2, sales: 369500 },
];

export const topItems = [
  { item: 'Paneer Tikka Wrap', sold: 1820 },
  { item: 'Hyderabadi Biryani', sold: 1760 },
  { item: 'Masala Dosa', sold: 1690 },
  { item: 'Butter Chicken Bowl', sold: 1530 },
  { item: 'Veg Thali', sold: 1480 },
  { item: 'Chole Bhature', sold: 1400 },
  { item: 'Chicken Roll', sold: 1310 },
  { item: 'Schezwan Noodles', sold: 1220 },
  { item: 'Rajma Rice', sold: 1180 },
  { item: 'Cold Coffee', sold: 1120 },
];

export const uploadHistory = [
  { fileName: 'sales_sep_week4.csv', branch: 'Bengaluru - Koramangala', status: 'Processed', uploadedAt: '2026-02-25 09:40', size: '1.2MB' },
  { fileName: 'sales_sep_week3.csv', branch: 'Mumbai - Andheri', status: 'Processed', uploadedAt: '2026-02-23 11:12', size: '0.9MB' },
  { fileName: 'sales_sep_week2.csv', branch: 'Delhi - CP', status: 'Failed', uploadedAt: '2026-02-19 18:04', size: '1.4MB' },
];

export const suggestions = [
  'Reduce paneer prep by 8% for Friday lunch slot.',
  'Shift rice batch timing 25 minutes later to match demand spikes.',
  'Bundle low-turnover side dishes to reduce spoilage in evening slots.',
];

export const peakWasteDays = [
  { day: 'Friday', wasteKg: 38 },
  { day: 'Saturday', wasteKg: 42 },
  { day: 'Sunday', wasteKg: 35 },
  { day: 'Monday', wasteKg: 21 },
  { day: 'Tuesday', wasteKg: 19 },
  { day: 'Wednesday', wasteKg: 25 },
  { day: 'Thursday', wasteKg: 29 },
];

export const branchTable = [
  { name: 'Bengaluru - Koramangala', manager: 'Nisha Rao', city: 'Bengaluru', active: true, monthlyWaste: 42000 },
  { name: 'Mumbai - Andheri', manager: 'Rohan Mehta', city: 'Mumbai', active: true, monthlyWaste: 46500 },
  { name: 'Delhi - CP', manager: 'Aniket Sharma', city: 'Delhi', active: true, monthlyWaste: 39900 },
  { name: 'Hyderabad - Hitech City', manager: 'Aarav Reddy', city: 'Hyderabad', active: false, monthlyWaste: 35500 },
];
