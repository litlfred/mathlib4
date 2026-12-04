import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:semiconj-iterate",
  "uses": [
    "thm:semiconj-iterate"
  ],
  "lean": {
    "ref": "mathlib:Function.Semiconj.iterate_right",
    "validation": "external"
  },
  "of": "thm:semiconj-iterate"
});
