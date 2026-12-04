import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:partition-of-unity",
  "uses": [
    "thm:partition-of-unity"
  ],
  "lean": {
    "ref": "mathlib:SmoothPartitionOfUnity.exists_isSubordinate",
    "validation": "external"
  },
  "of": "thm:partition-of-unity"
});
