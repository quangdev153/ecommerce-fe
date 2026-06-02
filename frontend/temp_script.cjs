const fs = require('fs');
const files = [
  'VendorAddProduct.jsx', 'VendorCustomerManagement.jsx',
  'VendorDashboard.jsx', 'VendorFinancialReports.jsx', 
  'VendorMarketingCenter.jsx', 'VendorOrderDetail.jsx',
  'VendorOrderManagement.jsx', 'VendorProductManagement.jsx'
];

const standardizedNavItems = `    const navItems = [
        { icon: FiGrid, label: 'Dashboard', path: '/vendor' },
        { icon: FiPackage, label: 'Products', path: '/vendor/products' },
        { icon: FiShoppingCart, label: 'Orders', path: '/vendor/orders' },
        { icon: FiStar, label: 'Marketing Center', path: '/vendor/marketing' },
        { icon: FiPieChart, label: 'Financial Reports', path: '/vendor/financials' },
        { icon: FiUsers, label: 'Customers', path: '/vendor/customers' },
        { icon: FiSettings, label: 'Settings', path: '#' },
    ];`;

files.forEach(file => {
  const path = 'd:/ecommerce-spring-boot/frontend/src/pages/Vendor/' + file;
  let content = fs.readFileSync(path, 'utf8');
  
  if (file === 'VendorMarketingCenter.jsx') {
    content = content.replace(/float-up/g, 'fade-in-up');
  }

  content = content.replace(/const navItems = \[\s*\{[\s\S]*?\];/m, standardizedNavItems);
  
  fs.writeFileSync(path, content, 'utf8');
  console.log('Updated ' + file);
});
