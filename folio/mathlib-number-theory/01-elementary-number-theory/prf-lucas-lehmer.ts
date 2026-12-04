import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:lucas-lehmer",
  "uses": [
    "thm:lucas-lehmer"
  ],
  "lean": {
    "ref": "mathlib:lucas_lehmer_sufficiency",
    "validation": "external"
  },
  "of": "thm:lucas-lehmer"
});
