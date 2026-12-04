import { remark } from "../../schema/builders";

export default remark({
  "label": "rem:source-coding-bound",
  "title": "Shannon's lower bound on code length (beyond the library)",
  "interprets": "thm:kraft-mcmillan",
  "tags": [
    "classical-recovery",
    "beyond-library"
  ],
  "uses": [
    "thm:kraft-mcmillan",
    "thm:gibbs"
  ]
});
