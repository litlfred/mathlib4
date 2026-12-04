import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:ctop-open",
  "uses": [
    "thm:ctop-open"
  ],
  "lean": {
    "ref": "mathlib:Ctop.Realizer.isOpen_iff",
    "validation": "external"
  },
  "of": "thm:ctop-open"
});
