import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:rfind",
  "uses": [
    "thm:rfind"
  ],
  "lean": {
    "ref": "mathlib:Partrec.rfind",
    "validation": "external"
  },
  "of": "thm:rfind"
});
