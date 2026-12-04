import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:encode-injective",
  "uses": [
    "thm:encode-injective"
  ],
  "lean": {
    "ref": "mathlib:Encodable.encode_injective",
    "validation": "external"
  },
  "of": "thm:encode-injective"
});
