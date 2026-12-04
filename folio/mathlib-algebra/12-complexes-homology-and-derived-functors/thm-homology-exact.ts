import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:homology-exact",
  "title": "Exactness in homology",
  "uses": [
    "thm:snake"
  ],
  "lean": {
    "ref": "mathlib:CategoryTheory.ShortComplex.ShortExact.homology_exact₂",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
