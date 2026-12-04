import { example } from "../../schema/builders";

export default example({
  "label": "ex:integers-not-wf",
  "title": "The integers are not well-founded",
  "interprets": "thm:wf-no-descending",
  "uses": [
    "thm:wf-no-descending"
  ]
});
