import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:abelian-one-dim",
  "uses": [
    "thm:abelian-one-dim"
  ],
  "lean": {
    "ref": "mathlib:Representation.IsIrreducible.finrank_eq_one_of_isMulCommutative",
    "validation": "external"
  },
  "of": "thm:abelian-one-dim"
});
