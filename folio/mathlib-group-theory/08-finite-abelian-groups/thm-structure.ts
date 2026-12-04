import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:structure",
  "title": "The structure of finite abelian groups",
  "uses": [
    "def:subgroup"
  ],
  "lean": {
    "ref": "mathlib:AddCommGroup.equiv_directSum_zmod_of_finite",
    "validation": "external"
  },
  "proofs": [
    "prf:structure"
  ],
  "tags": [
    "key-result"
  ]
});
