import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:portmanteau",
  "title": "The portmanteau theorem",
  "uses": [
    "def:measure"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.tendsto_of_forall_isOpen_le_liminf",
    "validation": "external"
  }
});
