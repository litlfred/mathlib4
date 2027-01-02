import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:sm-mem-saturation-iff",
  "title": "Elements of the saturation",
  "uses": [
    "def:sm-mul-saturated"
  ],
  "lean": {
    "ref": "mathlib:Submonoid.mem_saturation_iff",
    "validation": "external"
  }
});
