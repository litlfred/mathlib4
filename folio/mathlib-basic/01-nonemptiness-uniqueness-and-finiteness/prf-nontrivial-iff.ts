import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:nontrivial-iff",
  "uses": [
    "thm:nontrivial-iff"
  ],
  "lean": {
    "ref": "mathlib:not_nontrivial_iff_subsingleton",
    "validation": "external"
  },
  "of": "thm:nontrivial-iff"
});
