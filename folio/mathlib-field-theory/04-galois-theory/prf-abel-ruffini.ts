import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:abel-ruffini",
  "uses": [
    "thm:abel-ruffini"
  ],
  "lean": {
    "ref": "mathlib:isSolvable_gal_of_irreducible",
    "validation": "external"
  },
  "of": "thm:abel-ruffini"
});
