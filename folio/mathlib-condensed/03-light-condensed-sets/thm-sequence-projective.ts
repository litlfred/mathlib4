import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:sequence-projective",
  "title": "The free module on a convergent sequence is internally projective",
  "uses": [
    "thm:light-epi"
  ],
  "lean": {
    "ref": "mathlib:LightCondensed.internallyProjective_free_natUnionInfty",
    "validation": "external"
  },
  "proofs": [
    "prf:sequence-projective"
  ],
  "tags": [
    "key-result"
  ]
});
