> Current version 2.3.0: the displayed ML panel uses Polynomial degree 2, Linear Regression and Decision Tree depth 3 with bounded CSV-range sliders. See README.md and ml/train_colab_models.py. Earlier KNN descriptions and metrics below document version 2.2.0 and do not describe the current UI. Browser/Python parity and UI tests pass for all six cycles.

# Validation record — 2026-11-28

## Automated checks

- `npm test`: 16 tests passed, 0 failed.
- `node tests/experiment.js`: 40 fixed route scenarios, 50 repetitions per algorithm per scenario; every route valid and BFS/A* shortest lengths matched.
- One recorded local run: BFS mean 0.09241947 ms; A* mean 0.091579762 ms. These close timings are machine-specific; no general speed advantage is established.
- `npm run build`: produced modular static output and self-contained offline export.

## Browser observations

- Intro displays course, final project, Section 2, four students/IDs and supervisor. Department line removed.
- Enter button opens three-mode home.
- Cooling workshop manually assembled and completed; COP 3.75, rejected heat 38 kW at QL=30 and Win=8.
- After adding explicit energy tools, guided circuit energy validation checked; a branch at Grid 3,3 was rejected. Work input assigned to the expansion valve was rejected; removing it restored validity.
- All four workshops completed with valid reference inputs. Heating COP=5; both power examples net=70 kW, eta=35%.
- Rankine advisor case A showed 28.32%, 790 kW net at 1 kg/s; typing flow=2 updated net output to 1,580 kW while efficiency stayed unchanged.
- First-person factory rendered, with live map and four distinct decision explanations. Cooling station dialog opened; valid inputs restored it and the home screen retained 1/4 factory progress.
- In-browser smoke diagnostics: 12/12 passed.

## Limits

No full four-station factory playthrough, physical mobile-device test, human learning study or broad performance benchmark was performed. Full 3D polygon graphics, real-fluid state solving and trained ML are outside this edition. Do not present these checks as proof of a full-mark report or independent thermodynamic property validation.

## Revision 2 — true 3D and illustrated workshop

- `npm test`: 18 tests passed, including real mesh geometry and progressively richer robot models.
- Rebuilt the scene and application with Three.js/esbuild; self-contained offline export embeds artwork and all runtime code.
- Browser verified: original illustrated island/assistant, SVG equipment and pipes, four clickable boundary energy ports and their live values. Cooling reference changed top to 30 kW, left to 8 kW, bottom to 38 kW and right to 0 kW; COP 3.75 and mission success.
- The cloud inspection browser has WebGL disabled (`GL_VENDOR = Disabled`, context creation failed). It displayed the explicit 3D initialization error. This does **not** validate actual 3D rendering, device performance, running/jumping or full factory playthrough. Those require a WebGL-capable browser/device.
- Geometry tests confirm the four robot models contain real mesh geometry with tier-specific structures. They do not replace a visual gameplay test.

## Revision 2.0.1 — movement freeze and 2D corrections

Root cause: the v2 minimap referenced `stationColors` after that palette had been removed during the renderer replacement. The first `drawMap()` threw after rendering a 3D frame and before scheduling another animation frame. The missing palette is restored.

A regression test now calls the actual factory simulation over multiple frames using a scene adapter (not a WebGL renderer). It checks continued scheduling, Arabic-layout physical WASD, release/blur, touch movement, pause/resume and jumping. A separate input test covers `KeyboardEvent.code` normalization. SVG tests cover eight distinct equipment kinds and unique gradient references. Total: 21 passing tests.

2D images now distinguish compressor, pump, turbine, condenser, evaporator, valve, boiler and heater. Names/images are constrained to their cells. Energy cable endpoints are measured from actual DOM geometry and recalculated by ResizeObserver. Browser verified the corrected cooling circuit and live 30/8/38/0 kW ports, COP 3.75 and mission completion. Desktop 2D screenshot reviewed internally.

JS/CSS content hashes are added to the hosted entrypoint URLs to prevent stale cached assets after deployment. Offline HTML and source ZIP are rebuilt from the same source. The cloud browser's WebGL limitation remains; the input/simulation test is not a rendered 3D gameplay benchmark.

## Revision 2.0.2 — faster continuous robots and rendering work reduction

- Robot grid teleports at 0.85-second intervals were replaced by continuous integration toward adjacent waypoints. Base speed is 2.1–2.6 cells/s, with a 15% pursuit boost. Body heading uses exponential, time-based damping.
- Tests compare robot travel at 30/60/144 FPS, exact stopping, distance-based battery consumption and frame-independent heading. Runtime regression also checks robot displacements stay below a per-frame bound, HUD throttling and quality-mode switching.
- Static meshes are merged by material/vertex schema while selected engineer, robot subtrees, beacons, crusher plates and station rotors remain separate. A geometry test merges 20 fixed meshes to one and verifies world-space bounds and preservation of the animated subtree. This small test demonstrates batching correctness; it is not an end-to-end FPS benchmark.
- Smooth is the default quality mode (pixel ratio capped at 1, real-time shadows off). Balanced uses up to 1.25× and cached static shadows. DOM text is updated only when changed; HUD dispatch is capped at 10 Hz. Hidden minimaps are not redrawn. Collision sets are reused until crusher state changes.
- Full test suite: 25 tests. Builds include new motion and batching modules. Actual WebGL/device FPS was not measured; cloud WebGL remains unavailable. These changes reduce draw calls and repeated CPU/UI work without guaranteeing a particular device's frame rate.

## Project game · 2.1.0

The fourth menu mode adds independent deterministic tests for all 160 allowed engineering preset combinations, energy conservation, four answer choices, sector visibility with wall occlusion, reflex memory boundaries, goal retargeting, actual sabotage, route-based utility choice, three hearts, pause and completion. A DOM runtime test drives Arabic-layout physical WASD movement to the steam station, opens the actual repair modal, checks four presets per field, holds the world paused, retries a wrong answer, changes an output preset and answers correctly, then checks restart and listener/RAF cleanup. Canvas drawing is stubbed only for that runtime test. Cloud-browser inspection separately confirmed the four-card menu, rendered grid, distinct robot sprites, equipment images, movement, sectors, and guide/pause controls. No GPU or device FPS benchmark was performed.

## ML Advisor · 2.2.0 · 2026-12-01

44 JavaScript tests and three Python preparation tests passed. The bundle/offline export built successfully. JavaScript parity tests use actual Python/sklearn predictions on held-out cases, exact training cases and non-grid queries. Boundary-distance ties are included consistently in both implementations. The 120-row approved CSV is preserved; all equivalent cases stay in the same split.

| Family | Test cases | KNN MAE | KNN RMSE | KNN R² |
|---|---:|---:|---:|---:|
| cooling | 4 | 0.846540 COP | 0.922626 COP | 0.648521 |
| heating | 4 | 0.846540 COP | 0.922626 COP | 0.648521 |
| power | 4 | 1.663839 pp | 2.206861 pp | 0.976139 |

These small held-out metrics are not accuracy percentages and do not imply real-plant validity. Cooling/heating share numeric pairs and power cycles share one model, so independent test feature groups total eight. Browser verified selection switching, new input QL=35/Win=12/Wout=0 giving approximately 2.977 predicted versus 2.917 reference COP, visible error and neighbor evidence. No physical-mobile test was performed. See ML-ADVISOR.md and the full test-prediction CSV for reproducible results.
