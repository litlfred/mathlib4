import { definition } from "../../schema/builders";

export default definition({
  "label": "def:fintype",
  "title": "finite type",
  "defines": [
    "fintype"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Fintype",
    "validation": "external"
  }
});
