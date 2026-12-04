import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:yoneda-lemma",
  "uses": [
    "thm:yoneda-lemma"
  ],
  "lean": {
    "ref": "mathlib:CategoryTheory.yonedaEquiv",
    "validation": "external"
  },
  "of": "thm:yoneda-lemma"
});
