import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:chinese-remainder-zmod",
  "uses": [
    "thm:chinese-remainder-zmod"
  ],
  "lean": {
    "ref": "mathlib:ZMod.chineseRemainder",
    "validation": "external"
  },
  "of": "thm:chinese-remainder-zmod"
});
