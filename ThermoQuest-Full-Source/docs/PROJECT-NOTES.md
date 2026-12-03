> Current version 2.3.0: the displayed ML panel uses Polynomial degree 2, Linear Regression and Decision Tree depth 3 with bounded CSV-range sliders. See README.md and ml/train_colab_models.py. Earlier KNN descriptions and metrics below document version 2.2.0 and do not describe the current UI. Browser/Python parity and UI tests pass for all six cycles.

# Project handover notes

## Problem and system flow

The engineering problem is choosing an appropriate thermal-cycle family and understanding energy flows. The educational game also makes four AI-agent decision mechanisms observable.

Input → bound/type checks → explicit rules or numerical model → decision/result → player engineering action.

Advisor example: goal=power, source=steam → Rankine rule → choose a given enthalpy case and steam flow → calculate pump/turbine work and heat transfers → assess net output and efficiency. If conditions require a real pressure-temperature feasibility study, this limited model is insufficient.

## Numerical basis and manual examples

Heat and work quantities are positive magnitudes. Wnet=Wout−Win. Power/heat rates in workshop are kW. Negative net work for heat pumps and refrigerators means electrical consumption. Ignoring kinetic/potential effects, the workshop assumes steady energy accounting and no heat/work losses beyond those specified.

- Cooling: QL=30, Win=8. COP=30/8=3.75. QH=30+8=38 kW.
- Heating: QH=60, Win=12. COP=60/12=5. QL=60−12=48 kW.
- Workshop Rankine: Qin=200, Wt=80, Wp=10. Wnet=70; eta=70/200=35%; Qout=130 kW.
- Workshop Brayton: Qin=200, Wt=120, Wc=50. Wnet=70; eta=35%; Qout=130 kW.

These two power examples share the same numeric result but have different equipment and application. They are specified transfer exercises, not states solved from steam/air properties.

Advisor Rankine case A: given h1=200, h2=210, h3=3000, h4=2200 kJ/kg. At 1 kg/s: Wp=10, Wt=800, Qin=2790, Qout=2000, Wnet=790 kW. eta=790/2790=28.3154%. Cases B/C vary given enthalpies only; no claim is made about a real fluid's saturation feasibility.

Advisor Brayton: constant cp=1.005 kJ/(kg K), gamma=1.4, ideal gas, isentropic compression/expansion, constant-pressure heat transfer, no pressure losses. T2=T1 rp^((gamma−1)/gamma); T4=T3/rp^((gamma−1)/gamma). Work/heat in kJ/kg, not kW without mass flow.

Advisor Otto: constant specific heats, ideal air-standard cycle, isentropic compression/expansion, constant-volume heat addition/rejection; eta=1−r^(1−gamma).

Advisor Diesel: constant specific heats, ideal air-standard cycle, isentropic compression/expansion, constant-pressure heat addition, constant-volume heat rejection. eta=1−(rho^gamma−1)/(r^(gamma−1) gamma (rho−1)). Compression ratio and cutoff ratio ranges are restricted. Gross compression and expansion work are not individually resolved.

Cooling/heating advisor: specified heat and compressor work only; no refrigerant state or COP-vs-temperature solver. Real COP limits cannot be checked without source/sink temperatures.

## Data description and preparation

Data files contain four manually constructed workshop reference cases, three illustrative given-enthalpy cases, and 40 generated navigation configurations with measured runtimes. Units and feature meanings are encoded in column headers. Empty efficiency/COP cells mean not applicable, not missing measurements. Numeric inputs are converted to numbers, checked finite and bounded; impossible modeled balances are rejected. These original reference/navigation datasets are not ML training data. Version 2.2.0 adds a separate fitted KNN pipeline using the approved 120-case CSV, training-only scaling and a grouped-equivalent 80/20 holdout. See ML-ADVISOR.md; do not conflate its ML evaluation with the original navigation tests.

Reference data are small and deliberately hand-checkable. Navigation cases cover five destinations, all directed distinct pairs and two crusher states: 5×4×2=40. Runtime timing averages 50 executions per method/case. Timing depends on machine and warmup; shortest path equality and adjacency/obstacle checks are more reliable comparisons. These cases assess route planning, not whether the educational game improves learning.

## Agent observability and constraints

The factory map is a grid with walls, stations and moving barriers. Robots sample current positions and line of sight; player contact causes damage. Model-based policy retains only a last-seen target. Goal/utility agents have access to station locations/status. Utility policy can observe player distance even when not in line of sight; do not describe its information model as the same as the reflex robot's. All agents receive local map collision information. Memory and planning differences are visible in the observatory.

Utility: recharge=(1−battery)×12−2; sabotage=stationValue×5−distance×0.6; chase=5−playerDistance×0.7. Battery decreases by 0.035 per cell move and recharges at a green pad. Coefficients are illustrative gameplay choices. The goal agent prioritizes already operational stations then distance. Robot policies select adjacent waypoints when a robot arrives (idle re-evaluation is capped at one per 0.12 seconds). Motion between waypoints is continuous at 2.1–2.6 grid cells/s; pursuit multiplies speed by 1.15. Battery use is proportional to traveled distance. Rendering no longer eases toward teleported grid positions. The player moves continuously. Robots/obstacles are educational hazards, not industrial risk models.

## Validation and comparison

Run `npm test` for arithmetic, connection, policy and accessibility tests. Run `node tests/experiment.js` for independent BFS/A* comparison on fixed map scenarios. The browser has additional smoke diagnostics in Home. Record actual command output, environment and browser observations; do not manufacture user-study outcomes, accuracy, F1, RMSE or recent-paper references.

Alternative choices: A* uses Manhattan heuristic and sorted frontier; BFS expands in FIFO order. Both have unit-cost grid moves and should yield shortest paths. A* may or may not be faster in this small JavaScript implementation due to sorting costs. The generated CSV provides evidence for this specific map, not a general conclusion.

## Instructor report and presentation still to prepare

Use the instructor rubric for final section order, length and formatting. Include problem, literature, data, method selection/alternative, implementation, experiments, interpretation, engineering constraints, conclusions, references and appendices. Add two verified recent AI engineering applications and explain a concrete design decision informed by their evaluation. Cite course slides only after verifying chapter/page against the actual files. Assign the four students' real contributions; every member should speak in the presentation. Submit report PDF plus source/data ZIP as required; a hosted link is supplementary.

Suggested live demonstration: academic intro → correct vs branched pipe circuit → explicit heat/work ports → successful cooling case → steam recommendation and manual Rankine check → watch reflex lose the player versus model remember → goal BFS replan at a crusher → utility choose charging at low battery → show navigation CSV.

## Visual revision 2

The factory now uses actual Three.js mesh geometry, WebGL2, directional/hemi lighting and shadow maps. The selected engineer is visible in third person; camera yaw/pitch, running and jumping are supported. Robot complexity increases from a sphere to an armored utility robot; this is a visual metaphor, not a claim that utility agents are universally more intelligent. Main equipment bays have player collision boundaries; sabotage robots stop adjacent to their target rather than entering the equipment.

The 2D graph rules and energy calculations remain unchanged. Four boundary ports show heat/work rate magnitudes and directions; teal pipes carry fluid, blue lines represent work, amber lines heat. SVG equipment artwork and the original island/assistant replace the pixel-style workshop. Every grid row has equal size.

## Current ML extension · 2.2.0

Cycle Advisor now includes a fitted supervised KNN energy estimator in a separate panel. It uses the approved formula CSV and a generated numeric counterpart, 16 training/four test cases per family, exported model JSON and identical browser weighting. Source cases are synthetic simple energy balances; no pressure-temperature property inference is added. The data have 40 distinct energy cases across 120 rows. Both the chosen KNN and a fixed-depth decision tree have measured held-out results. Full methodology, test limitations and report guidance are in ML-ADVISOR.md. This supersedes any earlier blanket statement that the whole project has no trained model; the four robot policies and the cycle-choice rules remain explicitly programmed.

Current navigation: both planning robots use BFS. The BFS/A* comparison above is a benchmark, not the current robot navigation algorithm.
