import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:dfun-like-ext",
  "uses": [
    "thm:dfun-like-ext"
  ],
  "lean": {
    "ref": "mathlib:DFunLike.ext",
    "validation": "external"
  },
  "of": "thm:dfun-like-ext"
});
