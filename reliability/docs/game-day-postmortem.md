# Game Day Exercise & Blameless Post-Mortem

## Incident Summary
- **Date:** [Insert Date]
- **Simulated Failure:** Manual termination of API pod during active k6 load test (`kubectl delete pod -l app=market-tracker-api`).
- **SLO Impacted:** API Availability (99.0% target).

## Incident Timeline (WAT)
- **T+00:00:** Controlled k6 load test started (`k6 run reliability/k6/load_test.js`).
- **T+00:20:** API pod forcefully deleted on non-production cluster to simulate container crash.
- **T+00:XX:** `HighAPIErrorRate` alert transitioned to `Firing` in Prometheus/Grafana.
- **T+00:YY:** Kubernetes ReplicaSet scheduled and started replacement pod; health checks returned `200 OK`.
- **Time to Restore Service (MTTR):** [Insert exact seconds/minutes].

## Root Cause & Preventive Action Items
- **Observation:** Single-replica pod caused brief unavailability while Kubernetes pulled/started the replacement container.
- **Action Item 1:** Configure `replicas: 2` in the Kubernetes Deployment manifest to eliminate single-pod downtime.
- **Action Item 2:** Tune Kubernetes `readinessProbe` intervals so traffic only routes once the API is fully ready.
