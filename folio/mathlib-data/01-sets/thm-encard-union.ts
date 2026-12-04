import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:encard-union",
  "title": "Inclusion and exclusion for two sets",
  "uses": [
    "def:set-finite"
  ],
  "lean": {
    "ref": "mathlib:Set.encard_union_add_encard_inter",
    "validation": "external"
  },
  "proofs": [
    "prf:encard-union"
  ],
  "tags": [
    "key-result"
  ]
});
