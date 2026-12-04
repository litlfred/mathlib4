import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:strong-rec",
  "uses": [
    "thm:strong-rec"
  ],
  "lean": {
    "ref": "mathlib:Primrec.nat_strong_rec",
    "validation": "external"
  },
  "of": "thm:strong-rec"
});
