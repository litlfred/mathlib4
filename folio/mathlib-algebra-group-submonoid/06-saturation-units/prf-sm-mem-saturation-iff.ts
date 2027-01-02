import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:sm-mem-saturation-iff",
  "uses": [
    "thm:sm-mem-saturation-iff"
  ],
  "lean": {
    "ref": "mathlib:Submonoid.mem_saturation_iff",
    "validation": "external"
  },
  "of": "thm:sm-mem-saturation-iff"
});
