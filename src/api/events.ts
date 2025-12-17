import axios from 'axios';
import { EventType } from '../config/config';

export const eventApi = axios.create({
  baseURL: 'http://localhost:8000/api/',
});

// Transform underscore to hyphen for API URLs
function toApiFormat(eventType: EventType): string {
  return eventType.replace(/_/g, '-');
}

export async function fetchOverview(
  eventType: EventType,
  days = 7
) {
  const apiPath = toApiFormat(eventType);
  const res = await eventApi.get(`${apiPath}/overview`, {
    params: { days },
  });

  return res.data.data;
}


export async function fetchStats(
  eventType: EventType,
  date?: string
) {
  const apiPath = toApiFormat(eventType);
  const res = await eventApi.get(`${apiPath}/stats`, {
    params: { date },
  });

  return res.data.data;
}

