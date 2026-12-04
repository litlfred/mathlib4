import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:sum-encoding",
  "uses": [
    "thm:sum-encoding"
  ],
  "lean": {
    "ref": "mathlib:Encodable.encode_inl",
    "validation": "external"
  },
  "of": "thm:sum-encoding"
});
