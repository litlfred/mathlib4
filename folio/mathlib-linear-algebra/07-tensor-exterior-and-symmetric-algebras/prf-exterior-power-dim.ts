import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:exterior-power-dim",
  "uses": [
    "thm:exterior-power-dim"
  ],
  "lean": {
    "ref": "mathlib:exteriorPower.finrank_eq",
    "validation": "external"
  },
  "of": "thm:exterior-power-dim"
});
