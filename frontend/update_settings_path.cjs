const fs = require('fs');
const files = [
  'VendorAddProduct.jsx', 'VendorCustomerManagement.jsx',
  'VendorDashboard.jsx', 'VendorFinancialReports.jsx', 
  'VendorMarketingCenter.jsx', 'VendorOrderDetail.jsx',
  'VendorOrderManagement.jsx', 'VendorProductManagement.jsx',
  'VendorCustomerDetail.jsx'
];

files.forEach(file => {
  const path = 'd:/ecommerce-spring-boot/frontend/src/pages/Vendor/' + file;
  if (!fs.existsSync(path)) return;
  let content = fs.readFileSync(path, 'utf8');
  
  content = content.replace(/{ icon: FiSettings, label: 'Settings', path: '#' }/g, 
                            "{ icon: FiSettings, label: 'Settings', path: '/vendor/settings' }");
  
  fs.writeFileSync(path, content, 'utf8');
  console.log('Updated ' + file);
});
