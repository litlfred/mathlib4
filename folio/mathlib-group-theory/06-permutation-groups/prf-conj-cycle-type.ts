import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:conj-cycle-type",
  "uses": [
    "thm:conj-cycle-type"
  ],
  "lean": {
    "ref": "mathlib:Equiv.Perm.isConj_iff_cycleType_eq",
    "validation": "external"
  },
  "of": "thm:conj-cycle-type"
});
