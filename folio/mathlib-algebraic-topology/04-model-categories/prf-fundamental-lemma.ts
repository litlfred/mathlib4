import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:fundamental-lemma",
  "uses": [
    "thm:fundamental-lemma"
  ],
  "lean": {
    "ref": "mathlib:HomotopicalAlgebra.bijective_leftHomotopyClassToHom",
    "validation": "external"
  },
  "of": "thm:fundamental-lemma"
});
