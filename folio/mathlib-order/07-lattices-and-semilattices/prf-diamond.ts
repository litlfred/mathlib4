import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:diamond",
  "uses": [
    "thm:diamond"
  ],
  "lean": {
    "ref": "mathlib:infIccOrderIsoIccSup",
    "validation": "external"
  },
  "of": "thm:diamond"
});
