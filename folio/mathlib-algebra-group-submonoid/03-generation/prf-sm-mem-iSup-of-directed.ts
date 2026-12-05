import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:sm-mem-isup-of-directed",
  "uses": [
    "thm:sm-mem-isup-of-directed"
  ],
  "lean": {
    "ref": "mathlib:Submonoid.mem_iSup_of_directed",
    "validation": "external"
  },
  "of": "thm:sm-mem-isup-of-directed"
});
