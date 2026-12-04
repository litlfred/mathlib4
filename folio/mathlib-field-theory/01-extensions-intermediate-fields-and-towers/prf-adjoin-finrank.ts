import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:adjoin-finrank",
  "uses": [
    "thm:adjoin-finrank"
  ],
  "lean": {
    "ref": "mathlib:IntermediateField.adjoin.finrank",
    "validation": "external"
  },
  "of": "thm:adjoin-finrank"
});
