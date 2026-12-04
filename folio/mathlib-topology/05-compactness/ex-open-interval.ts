import { example } from "../../schema/builders";

export default example({
  "label": "ex:open-interval",
  "title": "An open interval is not compact",
  "interprets": "def:compact-set",
  "uses": [
    "def:compact-set"
  ]
});
