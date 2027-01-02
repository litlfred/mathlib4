import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Faithful and pretransitive actions",
  label: "chap:ga-faithful-pretransitive",
  tabLabel: "4",
  sections: [
    section({"title": "Faithful actions", "label": "sec:ga-faithful", "blocks": ["ga-ft-1", "def-ga-faithful-smul", "ga-ft-2"]}),
    section({"title": "Pretransitive actions", "label": "sec:ga-pretransitive", "blocks": ["ga-ft-2b", "def-ga-is-pretransitive", "ga-ft-3"]}),
  ],
});
