import { example } from "../../schema/builders";

export default example({
  "label": "ex:monoid-no-cancel",
  "title": "A monoid without cancellation",
  "interprets": "thm:mul-left-cancel",
  "uses": [
    "thm:mul-left-cancel"
  ]
});
