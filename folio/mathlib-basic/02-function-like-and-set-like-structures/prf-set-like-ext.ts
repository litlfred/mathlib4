import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:set-like-ext",
  "uses": [
    "thm:set-like-ext"
  ],
  "lean": {
    "ref": "mathlib:SetLike.ext",
    "validation": "external"
  },
  "of": "thm:set-like-ext"
});
