import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:ss-mem-isup-of-directed",
  "uses": [
    "thm:ss-mem-isup-of-directed"
  ],
  "lean": {
    "ref": "mathlib:Subsemigroup.mem_iSup_of_directed",
    "validation": "external"
  },
  "of": "thm:ss-mem-isup-of-directed"
});
