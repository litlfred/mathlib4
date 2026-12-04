import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:zmod-card",
  "uses": [
    "thm:zmod-card"
  ],
  "lean": {
    "ref": "mathlib:ZMod.card",
    "validation": "external"
  },
  "of": "thm:zmod-card"
});
