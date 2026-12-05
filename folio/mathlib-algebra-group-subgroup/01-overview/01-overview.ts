import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Overview",
  label: "chap:sg-overview",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:sg-overview", "blocks": ["sg-intro", "sg-reading-order"]}),
  ],
});
