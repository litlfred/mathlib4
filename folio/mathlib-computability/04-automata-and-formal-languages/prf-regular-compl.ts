import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:regular-compl",
  "uses": [
    "thm:regular-compl"
  ],
  "lean": {
    "ref": "mathlib:Language.IsRegular.compl",
    "validation": "external"
  },
  "of": "thm:regular-compl"
});
