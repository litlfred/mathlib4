import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:lex-well-founded",
  "uses": [
    "thm:lex-well-founded"
  ],
  "lean": {
    "ref": "mathlib:Finsupp.Lex.wellFoundedLT",
    "validation": "external"
  },
  "of": "thm:lex-well-founded"
});
