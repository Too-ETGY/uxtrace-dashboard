import eventConfigs, {EventType} from '../config/config';
import { fetchOverview, fetchStats } from '../api/events';
import { normalizeChartData, normalizeStatsData } from '../utils/normalizer';

export async function loadOverviewData(eventType: EventType) {
  const config = eventConfigs[eventType];
  if (!config) throw new Error('Unknown event type');

  const apiData = await fetchOverview(eventType);

  return normalizeChartData(
    apiData,
    config.categories,
    config.keyField
  );
}

export async function loadStatsData(eventType: EventType, date?: string) {
  const config = eventConfigs[eventType];
  if (!config) throw new Error('Unknown event type');

  const apiData = await fetchStats(eventType, date);

  return normalizeStatsData(apiData, config.categories, config.keyField);
}
