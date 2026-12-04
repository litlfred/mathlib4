import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:equiv-fun-on-finite",
  "uses": [
    "thm:equiv-fun-on-finite"
  ],
  "lean": {
    "ref": "mathlib:Finsupp.equivFunOnFinite",
    "validation": "external"
  },
  "of": "thm:equiv-fun-on-finite"
});
