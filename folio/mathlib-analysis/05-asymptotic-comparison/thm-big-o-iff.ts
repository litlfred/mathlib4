import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:big-o-iff",
  "title": "Characterisation of big-O",
  "uses": [
    "def:is-big-o"
  ],
  "lean": {
    "ref": "mathlib:Asymptotics.isBigO_iff",
    "validation": "external"
  }
});
