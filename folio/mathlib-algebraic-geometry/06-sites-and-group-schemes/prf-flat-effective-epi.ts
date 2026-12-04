import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:flat-effective-epi",
  "uses": [
    "thm:flat-effective-epi"
  ],
  "lean": {
    "ref": "mathlib:CategoryTheory.EffectiveEpi",
    "validation": "external"
  },
  "of": "thm:flat-effective-epi"
});
