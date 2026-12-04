import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:hindman",
  "uses": [
    "thm:hindman"
  ],
  "lean": {
    "ref": "mathlib:Hindman.FP_partition_regular",
    "validation": "external"
  },
  "of": "thm:hindman"
});
