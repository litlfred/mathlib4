import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:path-assoc",
  "uses": [
    "thm:path-assoc"
  ],
  "lean": {
    "ref": "mathlib:Path.Homotopic.Quotient.trans_assoc",
    "validation": "external"
  },
  "of": "thm:path-assoc"
});
