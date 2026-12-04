import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:compactly-generated",
  "title": "Compactly generated spaces are condensed sets",
  "uses": [
    "def:condensed"
  ],
  "lean": {
    "ref": "mathlib:CondensedSet.fullyFaithfulCompactlyGeneratedToCondensedSet",
    "validation": "external"
  },
  "proofs": [
    "prf:compactly-generated"
  ],
  "tags": [
    "key-result"
  ]
});
