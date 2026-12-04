import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:universe-not-set",
  "uses": [
    "thm:universe-not-set"
  ],
  "lean": {
    "ref": "mathlib:Class.univ_notMem_univ",
    "validation": "external"
  },
  "of": "thm:universe-not-set"
});
