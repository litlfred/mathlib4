import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:regularity",
  "uses": [
    "thm:regularity"
  ],
  "lean": {
    "ref": "mathlib:ZFSet.regularity",
    "validation": "external"
  },
  "of": "thm:regularity"
});
