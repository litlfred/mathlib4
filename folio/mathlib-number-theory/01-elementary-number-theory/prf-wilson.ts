import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:wilson",
  "uses": [
    "thm:wilson"
  ],
  "lean": {
    "ref": "mathlib:ZMod.wilsons_lemma",
    "validation": "external"
  },
  "of": "thm:wilson"
});
