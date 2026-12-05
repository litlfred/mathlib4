import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Overview",
  label: "chap:ga-overview",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:ga-overview", "blocks": ["ga-intro", "ga-reading-order"]}),
  ],
});
