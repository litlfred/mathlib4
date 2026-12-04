import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:picard-lindelof",
  "title": "The Picard–Lindelöf theorem",
  "uses": [],
  "lean": {
    "ref": "mathlib:IsPicardLindelof.exists_eq_forall_mem_Icc_hasDerivWithinAt",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
