import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Sheaves on spaces",
  label: "chap:14-sheaves-on-spaces",
  tabLabel: "14",
  sections: [
    section({"title": "Overview", "label": "sec:14-sheaves-on-spaces-overview", "blocks": ["14-sheaves-on-spaces-overview"]}),
    section({"title": "Presheaves and stalks", "label": "sec:14-sheaves-on-spaces-presheaves", "blocks": ["guide-presheaves"]}),
    section({"title": "The sheaf condition", "label": "sec:14-sheaves-on-spaces-sheaf-condition", "blocks": ["guide-sheaf-condition"]}),
    section({"title": "Modules", "label": "sec:14-sheaves-on-spaces-modules", "blocks": ["14-sheaves-on-spaces-modules"]}),
  ],
});
