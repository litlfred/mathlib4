import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:gibbs",
  "title": "Gibbs' inequality and its converse",
  "uses": [
    "prop:kl-as-f-div"
  ],
  "lean": {
    "ref": "mathlib:InformationTheory.klDiv_eq_zero_iff",
    "validation": "external"
  },
  "proofs": [
    "prf:gibbs"
  ],
  "tags": [
    "key-result"
  ]
});
