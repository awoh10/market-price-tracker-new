# Service Level Objectives (SLOs) & Error Budget Policy

## 1. Defined SLIs and Proposed SLOs

| SLI | Measurement | Proposed SLO |
| :--- | :--- | :--- |
| **API Availability** | Successful scheduled health probes divided by all scheduled probes | >= 99.0% |
| **API Read Latency** | 95th percentile (p95) response time for `GET /prices` under test workload | <= 1.0s |
| **Price Submission Success** | Valid `POST /prices` submissions stored divided by all valid attempts | >= 98.0% |

## 2. Error Budget Policy
- **Availability Error Budget:** At a 99.0% availability target, the allowable error budget is **1.0%** of eligible probes/requests in the monitoring window.
- **Freeze Rule:** If more than **50% of the error budget** (0.5%) is consumed before the end of the evaluation window, optional feature development freezes immediately and engineering effort shifts strictly to reliability and bug-fix tasks until stability is restored.
