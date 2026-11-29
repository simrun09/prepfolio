---
code: P4
title: Predictive maintenance and crew scheduling
question: When should each engine be serviced, given limited crews and hangar slots?
status: Planned
order: 4
---

- **Data:** NASA C-MAPSS turbofan engine data.
- **Prediction:** remaining-useful-life estimates, from a gradient-boosting baseline to an LSTM or 1D-CNN.
- **Decision:** a CP-SAT maintenance schedule that respects crew and hangar limits, compared with fixed-interval maintenance.
- **Result to report:** RUL error, unplanned failures avoided and total maintenance cost.
