import { definition } from "../../schema/builders";

export default definition({
  "label": "def:noetherian-ring",
  "title": "Noetherian ring",
  "defines": [
    "noetherian-ring"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:IsNoetherianRing",
    "validation": "external"
  }
});
