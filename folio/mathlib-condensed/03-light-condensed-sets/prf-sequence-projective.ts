import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:sequence-projective",
  "uses": [
    "thm:sequence-projective"
  ],
  "lean": {
    "ref": "mathlib:LightCondensed.internallyProjective_free_natUnionInfty",
    "validation": "external"
  },
  "of": "thm:sequence-projective"
});
