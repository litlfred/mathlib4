import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:average-projection",
  "uses": [
    "thm:average-projection"
  ],
  "lean": {
    "ref": "mathlib:Representation.isProj_averageMap",
    "validation": "external"
  },
  "of": "thm:average-projection"
});
