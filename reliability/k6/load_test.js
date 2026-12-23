import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '15s', target: 20 }, // Ramp up to 20 concurrent simulated users
    { duration: '30s', target: 20 }, // Sustain 20 concurrent users
    { duration: '15s', target: 0 },  // Ramp down gracefully
  ],
  thresholds: {
    // Verifies SLO 2: p95 read latency <= 1000ms (1 second)
    'http_req_duration{type:read}': ['p(95)<1000'],
    // Verifies SLO 1: Availability >= 99% (< 1% failure rate)
    'http_req_failed': ['rate<0.01'],
  },
};

const BASE_URL = __ENV.API_URL || 'http://localhost:3000';

export default function () {
  // Simulate a buyer browsing approved market prices
  const readRes = http.get(`${BASE_URL}/prices`, { tags: { type: 'read' } });
  check(readRes, {
    'GET /prices returned status 200': (r) => r.status === 200,
  });

  sleep(1);
}
