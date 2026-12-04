import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:union-decode",
  "uses": [
    "thm:union-decode"
  ],
  "lean": {
    "ref": "mathlib:Encodable.iUnion_decode₂",
    "validation": "external"
  },
  "of": "thm:union-decode"
});
