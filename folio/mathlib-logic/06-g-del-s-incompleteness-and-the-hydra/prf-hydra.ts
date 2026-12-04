import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:hydra",
  "uses": [
    "thm:hydra"
  ],
  "lean": {
    "ref": "mathlib:WellFounded.cutExpand",
    "validation": "external"
  },
  "of": "thm:hydra"
});
