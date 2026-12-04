import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:sequential",
  "title": "Sequential spaces are light condensed sets",
  "uses": [
    "thm:compactly-generated"
  ],
  "lean": {
    "ref": "mathlib:LightCondSet.fullyFaithfulSequentialToLightCondSet",
    "validation": "external"
  },
  "proofs": [
    "prf:sequential"
  ],
  "tags": [
    "key-result"
  ]
});
