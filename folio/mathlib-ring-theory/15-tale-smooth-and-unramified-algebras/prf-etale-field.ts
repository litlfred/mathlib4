import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:etale-field",
  "uses": [
    "thm:etale-field"
  ],
  "lean": {
    "ref": "mathlib:Algebra.FormallyEtale.iff_isSeparable",
    "validation": "external"
  },
  "of": "thm:etale-field"
});
