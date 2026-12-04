import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:flat-effective-epi",
  "title": "Faithfully flat morphisms are effective epimorphisms",
  "uses": [
    "thm:fpqc-subcanonical"
  ],
  "lean": {
    "ref": "mathlib:CategoryTheory.EffectiveEpi",
    "validation": "external"
  },
  "proofs": [
    "prf:flat-effective-epi"
  ],
  "tags": [
    "key-result"
  ]
});
