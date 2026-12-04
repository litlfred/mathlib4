import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:pythagorean",
  "uses": [
    "thm:pythagorean"
  ],
  "lean": {
    "ref": "mathlib:PythagoreanTriple.classification",
    "validation": "external"
  },
  "of": "thm:pythagorean"
});
