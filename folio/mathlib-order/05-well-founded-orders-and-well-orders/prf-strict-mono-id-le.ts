import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:strict-mono-id-le",
  "uses": [
    "thm:strict-mono-id-le"
  ],
  "lean": {
    "ref": "mathlib:StrictMono.id_le",
    "validation": "external"
  },
  "of": "thm:strict-mono-id-le"
});
