import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:post",
  "uses": [
    "thm:post"
  ],
  "lean": {
    "ref": "mathlib:ComputablePred.computable_iff_re_compl_re",
    "validation": "external"
  },
  "of": "thm:post"
});
