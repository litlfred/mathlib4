import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:fundamental-theorem",
  "uses": [
    "thm:fundamental-theorem"
  ],
  "lean": {
    "ref": "mathlib:IsGalois.intermediateFieldEquivSubgroup",
    "validation": "external"
  },
  "of": "thm:fundamental-theorem"
});
