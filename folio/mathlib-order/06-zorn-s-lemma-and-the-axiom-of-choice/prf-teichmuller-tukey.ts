import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:teichmuller-tukey",
  "uses": [
    "thm:teichmuller-tukey"
  ],
  "lean": {
    "ref": "mathlib:Order.IsOfFiniteCharacter.exists_maximal",
    "validation": "external"
  },
  "of": "thm:teichmuller-tukey"
});
