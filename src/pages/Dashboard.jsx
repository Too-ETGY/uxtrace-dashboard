import EventChartCard from '../components/EventChartCard';
import chartConfigs from '../config/config';

const HomeDashboard = ({ onSelect }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {Object.keys(chartConfigs).map((eventType) => (
        <EventChartCard
          key={eventType}
          eventType={eventType}
          onClick={() => onSelect(eventType)}
        />
      ))}
    </div>
  );
};

export default HomeDashboard;
