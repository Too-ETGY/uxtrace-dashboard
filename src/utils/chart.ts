import chartConfigs from '../config/config';
import { COLORS } from '../config/config';
import type { EventType } from '../config/config';

const COLOR_LIST = Object.values(COLORS);

export function getChartConfig(eventType: EventType) {
  const config = chartConfigs[eventType];

  return {
    categories: config.categories,
    colors: COLOR_LIST.slice(0, config.categories.length),
  };
}
