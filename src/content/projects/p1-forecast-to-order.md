---
code: P1
title: Forecast-to-order engine
question: How much stock should each store order so shelves stay full without tying up cash?
status: Planned
order: 1
---

- **Data:** the M5 Walmart sales dataset (about 30,000 product–store series).
- **Prediction:** hierarchical demand forecasts, from seasonal-naive and ETS baselines to LightGBM on lag features, with quantile forecasts for uncertainty.
- **Decision:** newsvendor and (s, S) reorder policies, plus a MILP for replenishment under warehouse capacity, tested in a six-month simulation.
- **Result to report:** fill rate, holding cost and stock-out cost against a simple reorder rule.
