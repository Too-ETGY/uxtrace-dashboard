import Sidebar from './Sidebar';
import Topbar from './Topbar';

const Layout = ({ children, activePage, onMenuSelect }) => {
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar active={activePage} onSelect={onMenuSelect} />

      <div className="flex-1 overflow-auto">
        <Topbar />
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

export default Layout;
