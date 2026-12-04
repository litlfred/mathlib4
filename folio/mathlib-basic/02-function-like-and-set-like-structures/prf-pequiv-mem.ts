import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:pequiv-mem",
  "uses": [
    "thm:pequiv-mem"
  ],
  "lean": {
    "ref": "mathlib:PEquiv.mem_iff_mem",
    "validation": "external"
  },
  "of": "thm:pequiv-mem"
});
