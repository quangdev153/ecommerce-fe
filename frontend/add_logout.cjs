const fs = require('fs');
const files = fs.readdirSync('src/pages/Vendor').filter(f => f.endsWith('.jsx'));

files.forEach(file => {
  const path = 'src/pages/Vendor/' + file;
  let content = fs.readFileSync(path, 'utf8');
  
  // Add FiUser and FiLogOut to react-icons/fi imports if they don't exist
  if (!content.includes('FiUser')) {
    content = content.replace(/import \{([\s\S]*?)\} from 'react-icons\/fi';/, (match, p1) => {
      return `import {${p1}, FiUser, FiLogOut } from 'react-icons/fi';`;
    });
  } else if (!content.includes('FiLogOut')) {
    content = content.replace(/import \{([\s\S]*?)\} from 'react-icons\/fi';/, (match, p1) => {
      return `import {${p1}, FiLogOut } from 'react-icons/fi';`;
    });
  }

  const replacement = `                <div className="p-6 mt-auto border-t border-gray-50">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-[#FFF0F0] text-[#EE4D4D] rounded-full flex items-center justify-center shrink-0">
                            <FiUser size={18} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-gray-900 truncate">Vendor Admin</p>
                            <p className="text-[10px] text-gray-500 truncate">admin@vendor.com</p>
                        </div>
                    </div>
                    <Link to="/" className="w-full flex items-center gap-3 px-4 py-3 text-gray-500 hover:text-[#EE4D4D] hover:bg-[#FFF0F0] rounded-xl transition-colors font-bold">
                        <FiLogOut size={18} />
                        <span className="text-sm">Logout</span>
                    </Link>
                </div>
            </aside>`;

  // Replace from <div className="p-6 mt-auto"> down to </aside>
  content = content.replace(/<div className="p-6 mt-auto">[\s\S]*?<\/aside>/, replacement);
  
  fs.writeFileSync(path, content, 'utf8');
  console.log('Updated ' + file);
});
