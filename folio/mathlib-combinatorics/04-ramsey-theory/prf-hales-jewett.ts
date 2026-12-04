import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:hales-jewett",
  "uses": [
    "thm:hales-jewett"
  ],
  "lean": {
    "ref": "mathlib:Combinatorics.Line.exists_mono_in_high_dimension",
    "validation": "external"
  },
  "of": "thm:hales-jewett"
});
