import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:pw-one-mem-div-iff",
  "uses": [
    "lem:pw-one-mem-div-iff"
  ],
  "lean": {
    "ref": "mathlib:Set.one_mem_div_iff",
    "validation": "external"
  },
  "of": "lem:pw-one-mem-div-iff"
});
