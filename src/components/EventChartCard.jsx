import { useEffect, useState } from 'react';
import { EventOverviewChart } from './EventOverviewChart.tsx';
import { loadOverviewData } from '../api/use.ts';
import chartConfigs from '../config/config.ts';

const EventChartCard = ({ eventType, onClick }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    loadOverviewData(eventType).then(result => {
      setData(result);
    });
  }, [eventType]);

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-sm border cursor-pointer hover:shadow-md"
    >
      <div className="bg-blue-900 text-white px-4 py-2 font-semibold text-center">
        {eventType.replaceAll('_', ' ').toUpperCase()}
      </div>

      <EventOverviewChart
        eventType={eventType}
        data={data}
      />
    </div>
  );
};

export default EventChartCard;
