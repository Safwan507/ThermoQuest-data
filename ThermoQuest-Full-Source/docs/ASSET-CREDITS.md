# Asset and source credits

- `dist/assets/world.png` and `thermo.png`: restored from the team's original ThermoQuest source export supplied in this project workspace.
- `src/equipment-art.js` / `dist/equipment-art.js`: SVG equipment art adapted from the team's original `builder.js`.
- `src/three/plantParts.js`, `characterModel.js`, `characters.js`: procedural equipment/character code from the teammate-modified project uploaded by the user. Original recovery comments are preserved.
- `src/three/robotModels.js` and `scene.js`: new robot models and factory scene integration for this revision.
- Three.js: MIT; see `THREE-LICENSE.txt`. Build dependencies and exact versions are recorded in `package-lock.json`.

No external asset CDN or AI service is required at runtime. The 3D renderer requires a working WebGL2 context. If initialization fails, the game reports that limitation; it does not substitute a 2.5D renderer.
