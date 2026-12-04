import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:realizer-mem",
  "uses": [
    "thm:realizer-mem"
  ],
  "lean": {
    "ref": "mathlib:Filter.Realizer.mem_sets",
    "validation": "external"
  },
  "of": "thm:realizer-mem"
});
