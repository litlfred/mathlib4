import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:subset-construction",
  "uses": [
    "thm:subset-construction"
  ],
  "lean": {
    "ref": "mathlib:NFA.toDFA_correct",
    "validation": "external"
  },
  "of": "thm:subset-construction"
});
