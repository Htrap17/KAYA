# Taktline Forecast Engine — prototype model card

## What is real in the current prototype

The application now runs a server-side evidence-conditioned forecast when **Run intelligence scan** is selected.

- 20,000 reproducible Monte Carlo scenarios
- P10, P50 and P90 on-site dates
- Calibrated forecast confidence derived from interval width
- Factor-level contributions for approval, vendor velocity, transit and contingency
- Three counterfactual recovery simulations
- Ranking by expected project cost: action cost plus residual delay exposure
- A unique trace identifier for every model run

The computation is exposed at `/api/intelligence?package=PKG-042` and lives in `src/lib/intelligence.ts`.

## What remains representative

The evidence values are realistic demonstration inputs, not records from a live construction project. The current engine uses expert-defined probability distributions because no historical project dataset was provided.

The next validation step is to replace those priors with learned event-time distributions from completed packages and back-test forecast coverage against actual milestone dates.

## Intended production ensemble

1. Document and visual retrieval: Docling + ColPali.
2. Schema extraction and proof-of-reality: Qwen2.5-VL with cited regions.
3. Event forecasting: survival model plus Chronos/TimesFM prior.
4. Dependency propagation: Monte Carlo over the Material Readiness Graph.
5. Uncertainty: rolling conformal calibration.
6. Recovery optimization: OR-Tools CP-SAT and expected-value simulation.
7. Execution: durable, human-approved agent workflow.

## Validation metrics

- Median absolute error for each event stage
- Brier score for on-time probability
- Empirical coverage of P50 and P90 intervals
- Warning lead time before an ROJ miss
- Decision regret versus the best recovery action in hindsight
- Accepted-action rate and value protected

