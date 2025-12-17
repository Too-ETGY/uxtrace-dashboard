import { useState } from 'react';
import Layout from '../src/layout/layout';
import HomeDashboard from './pages/Dashboard';
import EventDetail from './pages/Details';

const App = () => {
  const [activePage, setActivePage] = useState('Home');
  const [detailView, setDetailView] = useState(null);

  const handleMenuSelect = (page) => {
    setActivePage(page);
    setDetailView(null);
  };

  return (
    <Layout
      activePage={activePage}
      onMenuSelect={handleMenuSelect}
    >
      {detailView ? (
        <EventDetail
          title={detailView}
          onBack={() => setDetailView(null)}
        />
      ) : activePage === 'Home' ? (
        <HomeDashboard onSelect={setDetailView} />
      ) : (
        <EventDetail
          title={activePage}
          onBack={() => setActivePage('Home')}
        />
      )}
    </Layout>
  );
};

export default App;
