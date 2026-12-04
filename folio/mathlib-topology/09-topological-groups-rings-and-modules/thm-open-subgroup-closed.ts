import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:open-subgroup-closed",
  "title": "Open subgroups are closed",
  "uses": [
    "def:topological-group"
  ],
  "lean": {
    "ref": "mathlib:Subgroup.isClosed_of_isOpen",
    "validation": "external"
  },
  "proofs": [
    "prf:open-subgroup-closed"
  ]
});
