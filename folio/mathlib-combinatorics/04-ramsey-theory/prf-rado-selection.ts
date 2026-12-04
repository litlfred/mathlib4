import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:rado-selection",
  "uses": [
    "thm:rado-selection"
  ],
  "lean": {
    "ref": "mathlib:Finset.rado_selection",
    "validation": "external"
  },
  "of": "thm:rado-selection"
});
