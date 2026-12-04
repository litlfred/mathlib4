import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:limit-unique",
  "uses": [
    "thm:limit-unique"
  ],
  "lean": {
    "ref": "mathlib:CategoryTheory.Limits.IsLimit.conePointUniqueUpToIso",
    "validation": "external"
  },
  "of": "thm:limit-unique"
});
