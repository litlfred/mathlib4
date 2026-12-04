import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:chain-rule",
  "uses": [
    "thm:chain-rule"
  ],
  "lean": {
    "ref": "mathlib:mfderiv_comp",
    "validation": "external"
  },
  "of": "thm:chain-rule"
});
