import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:pi-irrational",
  "title": "$\\pi$ is irrational",
  "uses": [],
  "lean": {
    "ref": "mathlib:irrational_pi",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
