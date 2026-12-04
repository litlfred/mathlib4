import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:church-rosser",
  "uses": [
    "thm:church-rosser"
  ],
  "lean": {
    "ref": "mathlib:Relation.church_rosser",
    "validation": "external"
  },
  "of": "thm:church-rosser"
});
