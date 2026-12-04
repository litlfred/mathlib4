import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:dual-matroid",
  "uses": [
    "thm:dual-matroid"
  ],
  "lean": {
    "ref": "mathlib:Matroid.dual_isBase_iff'",
    "validation": "external"
  },
  "of": "thm:dual-matroid"
});
