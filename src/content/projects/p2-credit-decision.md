---
code: P2
title: Credit risk and limit decision engine
question: Which applicants should a lender approve, and for how much, to maximise profit within a loss budget?
status: Planned
order: 2
---

- **Data:** Home Credit Default Risk.
- **Prediction:** a probability-of-default model built two ways, a weight-of-evidence logistic scorecard and LightGBM, both calibrated and explained with SHAP.
- **Decision:** a linear programme that sets approval cut-offs and credit limits, with drift monitoring (PSI) and a model card.
- **Result to report:** AUC and KS for both models, and expected profit against approve-everyone and rule-based baselines.
