import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "The action classes",
  label: "chap:ga-action-classes",
  tabLabel: "2",
  sections: [
    section({"title": "The axioms of an action", "label": "sec:ga-axioms", "blocks": ["ga-classes-1", "def-ga-mul-action", "ga-classes-2", "lem-ga-smul-inv-smul", "prf-ga-smul-inv-smul", "ga-classes-3"]}),
    section({"title": "Several actions on one set", "label": "sec:ga-several", "blocks": ["ga-classes-3b", "def-ga-smul-comm-class", "ga-classes-4", "def-ga-is-scalar-tower", "ga-classes-5"]}),
  ],
});
