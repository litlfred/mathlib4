import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:grouplike-independent",
  "uses": [
    "thm:grouplike-independent"
  ],
  "lean": {
    "ref": "mathlib:linearIndepOn_isGroupLikeElem",
    "validation": "external"
  },
  "of": "thm:grouplike-independent"
});
