import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:chinese-remainder-nat",
  "uses": [
    "thm:chinese-remainder-nat"
  ],
  "lean": {
    "ref": "mathlib:Nat.chineseRemainder",
    "validation": "external"
  },
  "of": "thm:chinese-remainder-nat"
});
