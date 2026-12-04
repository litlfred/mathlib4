import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:compactness",
  "uses": [
    "thm:compactness"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Language.Theory.isSatisfiable_iff_isFinitelySatisfiable",
    "validation": "external"
  },
  "of": "thm:compactness"
});
