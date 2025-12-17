const menuItems = [
  'Home',
  'Enter Page',
  'Stay Page',
  'Slide Page',
  'Button Show',
  'Button Click',
  'Confirm Value',
  'Confirm Result'
];

const Sidebar = ({ active, onSelect }) => {
  return (
    <div className="w-48 bg-blue-900 text-white flex flex-col">
      <div className="p-4">
        <div className="flex items-center gap-2 mb-8">
          <div>
            <img src="../../logo_uxtrace.png" alt="UXTrace" />
          </div>
        </div>

        <nav className="space-y-2">
          {menuItems.map(item => (
            <button
              key={item}
              onClick={() => onSelect(item)}
              className={`w-full text-left px-4 py-2 rounded text-sm transition-colors ${
                active === item
                  ? 'bg-white text-blue-900 font-semibold'
                  : 'hover:bg-blue-800'
              }`}
            >
              {item}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-4 border-t border-blue-800">
        <button className="flex items-center gap-2 text-sm hover:text-gray-200">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
