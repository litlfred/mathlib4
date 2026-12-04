import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:egz",
  "uses": [
    "thm:egz"
  ],
  "lean": {
    "ref": "mathlib:ZMod.erdos_ginzburg_ziv",
    "validation": "external"
  },
  "of": "thm:egz"
});
