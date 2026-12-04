import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:dold-kan",
  "uses": [
    "thm:dold-kan"
  ],
  "lean": {
    "ref": "mathlib:CategoryTheory.Abelian.DoldKan.equivalence",
    "validation": "external"
  },
  "of": "thm:dold-kan"
});
