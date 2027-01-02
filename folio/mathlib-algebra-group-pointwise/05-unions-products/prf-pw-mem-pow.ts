import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:pw-mem-pow",
  "uses": [
    "lem:pw-mem-pow"
  ],
  "lean": {
    "ref": "mathlib:Set.mem_pow",
    "validation": "external"
  },
  "of": "lem:pw-mem-pow"
});
