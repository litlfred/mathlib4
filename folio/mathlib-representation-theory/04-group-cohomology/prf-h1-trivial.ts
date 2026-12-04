import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:h1-trivial",
  "uses": [
    "thm:h1-trivial"
  ],
  "lean": {
    "ref": "mathlib:groupCohomology.H1IsoOfIsTrivial",
    "validation": "external"
  },
  "of": "thm:h1-trivial"
});
