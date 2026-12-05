import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Products of many elements",
  label: "chap:sm-products",
  tabLabel: "5",
  sections: [
    section({"title": "Products of many elements", "label": "sec:sm-products", "blocks": ["sm-prod-1", "thm-sm-prod-mem", "prf-sm-prod-mem", "sm-prod-2"]}),
  ],
});
