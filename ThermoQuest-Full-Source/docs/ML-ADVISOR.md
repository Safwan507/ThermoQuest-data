> Current version 2.3.0: the displayed ML panel uses Polynomial degree 2, Linear Regression and Decision Tree depth 3 with bounded CSV-range sliders. See README.md and ml/train_colab_models.py. Earlier KNN descriptions and metrics below document version 2.2.0 and do not describe the current UI. Browser/Python parity and UI tests pass for all six cycles.

# ML Advisor · 2.2.0 · approved 120-case dataset

## Scope

Cycle selection remains an explicit IF–THEN recommendation. The new panel below the existing Cycle Advisor uses a fitted K-nearest-neighbor regressor to estimate COP or efficiency from specified heat/work rates. It is separate from the ideal-cycle inputs above (Rankine enthalpy/flow, Brayton temperatures/pressure ratio, Otto/Diesel ratios). The original workshop and both adventure modes remain available.

The user approved `data/ThermoQuest-Cycles-120.csv`: 120 data rows, 20 per cycle, plus the header; six columns. Its last column contains Excel cell-reference formulas. The source file is preserved byte-for-byte. `ml/prepare_data.py` recognizes only the exact approved arithmetic formula for each row (no arbitrary eval), validates balances and makes `data/cycles-numeric.csv` with numeric labels.

These are synthetic examples calculated from steady energy accounting, not sensor measurements or real-fluid property data. For cooling, heat_kw means QL; for heating, QH; for power, Qin. Gross work magnitudes are nonnegative. COP = Q / (Win − Wout). Power efficiency = (Wout − Win) / Qin, stored as a fraction and displayed as a percentage. Derived heat output/input satisfies the specified overall energy balance. Thermodynamic feasibility based on temperature and refrigerant/steam properties is not established by this dataset.

## Features and targets

The input feature vector is [heat_kw, net_work_kw]. Net work is Win − Wout for COP and Wout − Win for power. This is a domain-derived input feature, not the target column. It permits equivalent gross work combinations to share one physically relevant net-work input. Reference COP/efficiency is calculated separately from the input and is never passed into the predictor.

There are three fitted models: cooling COP, heating COP, and power efficiency. The four power cycles share the same 20 energy-feature cases, so they share a power model. The cooling and heating numerical feature/label pairs also coincide, although Q has a different engineering meaning. Across the CSV there are 40 independent energy-feature/target groups, not 120 independent experiments. No extra larger generated dataset is used for this release.

## Training and holdout evaluation

Python 3.12, NumPy 2.3.5 and scikit-learn 1.8.0 were used. Install pinned Python dependencies from `ml/requirements.txt`. The model is a scikit-learn Pipeline: StandardScaler fitted on training data only, followed by KNeighborsRegressor. KNN is lazy, instance-based supervised regression: fitting stores training cases and their labels; prediction finds nearby examples. It is not iterative neural-network training.

Each family uses 16 training cases and four test cases, selected with seed 301. Equivalent cases across all cycle names use identical split assignments; duplicates never cross from training into test. Test data are absent from the deployed KNN training samples. There are eight independent held-out feature groups in total, even though per-family prediction files contain 12 entries.

The minimum neighbor count is fixed at three. At the third neighbor's distance, all tied examples participate, using inverse-distance weights. Exact training matches return their known value. Distances round to 12 decimal places consistently in Python and JavaScript to avoid floating-point tie instability. Python queries all 16 stored training points and applies a custom weight function selecting the nearest three plus boundary ties. This policy was chosen to avoid arbitrary equal-distance order, not to optimize held-out scores. A DecisionTreeRegressor(max_depth=3, random_state=301) is evaluated on the same train/test split as a fixed alternative. Neither model's hyperparameters were tuned on test data.

Report MAE, RMSE and R² from `data/ml-metrics.json`; R² is not percentage accuracy. Efficiency errors display in percentage points (multiply errors on fractional eta by 100). Four cases per family are insufficient for robust general-performance claims. Errors can be much larger at some points than in the example shown during the demo. The exact engineering formula remains the reference and is more appropriate for precise calculation of these simple balances.

## Browser integration

`dist/ml-predict.js` imports the exported model JSON and computes the same scaled neighbor distances and weighting. Prediction uses training labels, not the engineering formula. `energyReference` provides the separate analytic comparison. `predictPerformance(cycle, {heat, workIn, workOut})` validates inputs, derives net work, checks the dataset feature bounds and returns the prediction, reference, errors and supporting cases.

Outside the dataset bounds the panel shows the reference only and does not extrapolate an ML result. Invalid energy balances are rejected. Being inside rectangular bounds does not guarantee dense support or high accuracy. Users can change decimal inputs, inspect reference CSV row numbers and weights, export a prediction, and download source/formula CSV, numeric CSV and held-out results. Download content is bundled, so the offline HTML works without fetching files or running Python.

The model is fixed after training. Playing the game does not retrain it. To change the model, edit the approved dataset deliberately, rerun preparation/training, rerun tests and rebuild. The current validator expects exactly 20 cases for each of the six approved cycles and the six approved columns.

## Reproduce

```bash
python -m pip install -r ml/requirements.txt
python ml/prepare_data.py
python ml/train_model.py
python -m unittest discover -s ml -p 'test_*.py'
npm ci
npm test
npm run build
```

Generated files include `data/cycles-numeric.csv`, `ml-splits.csv`, `ml-test-predictions.csv`, `ml-metrics.json`, `ml-parity.json`, and browser JSON under `dist/data/`. Training can regenerate these using the same data and seed. The report stores the source CSV SHA-256. The original CSV and its formulas are not overwritten by preparation or training.

## Verification

- Python tests check the approved formulas, source preservation and rejection of unsupported formulas or wrong numeric labels.
- JavaScript tests verify parity with actual scikit-learn predictions on held-out and off-grid examples, exact training cases, weights, invalid balances, range checks, all six selections and no split leakage.
- DOM tests exercise all six panel selections, changed inputs, incomplete fields, out-of-range states and source/numeric CSV downloads.
- Cloud-browser inspection verified the full bundled app, selection switching and the new panel. For cooling QL=35 kW, Win=12 kW, Wout=0, the model estimated 2.977 COP versus a 2.917 analytic reference. This selected demonstration is not an overall accuracy measure.

## Rubric contribution

This adds a fitted supervised regressor, documented synthetic data, preprocessing, train/test separation, an alternative model, numeric performance metrics, and visible input/prediction/reference/error output. It supports methodology, data handling, implementation, validation and interpretation sections. It does not automatically fulfill the two recent engineering studies, final report, real member contributions, presentation, or instructor approval. Explain the limited engineering value honestly: the regressor approximates a known simple balance for education rather than replacing a thermodynamic property solver.

## Sources

- scikit-learn, KNeighborsRegressor: https://scikit-learn.org/stable/modules/generated/sklearn.neighbors.KNeighborsRegressor.html (accessed 2026-12-01).
- scikit-learn, StandardScaler: https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.StandardScaler.html (implementation API reference).
- scikit-learn, train_test_split: https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.train_test_split.html (implementation API reference).
- Approved team CSV and displayed steady energy equations are the synthetic-label source. Three.js and adapted visual assets retain their existing credits.
