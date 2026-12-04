import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:grothendieck-injective",
  "title": "A cancellative monoid embeds in its Grothendieck group",
  "uses": [
    "thm:localization-eq"
  ],
  "lean": {
    "ref": "mathlib:Algebra.GrothendieckGroup.of_injective",
    "validation": "external"
  },
  "proofs": [
    "prf:grothendieck-injective"
  ],
  "tags": [
    "key-result"
  ]
});
