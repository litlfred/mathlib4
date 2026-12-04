import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:semiconj-iterate",
  "title": "Semiconjugacies pass to iterates",
  "uses": [],
  "lean": {
    "ref": "mathlib:Function.Semiconj.iterate_right",
    "validation": "external"
  },
  "proofs": [
    "prf:semiconj-iterate"
  ],
  "tags": [
    "key-result"
  ]
});
