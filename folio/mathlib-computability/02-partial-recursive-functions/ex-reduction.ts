import { example } from "../../schema/builders";

export default example({
  "label": "ex:reduction",
  "title": "Reducing halting on one input to halting on another",
  "interprets": "thm:many-one",
  "uses": [
    "thm:many-one"
  ]
});
