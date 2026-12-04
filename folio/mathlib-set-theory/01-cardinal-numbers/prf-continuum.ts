import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:continuum",
  "uses": [
    "thm:continuum"
  ],
  "lean": {
    "ref": "mathlib:Cardinal.mk_real",
    "validation": "external"
  },
  "of": "thm:continuum"
});
