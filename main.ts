import { UriTemplate } from "uri-templates-es";

type Params = {
  param1?: string;
  param2?: string;
  param3?: string; // never in a template
};

export const expand = (template: string, params: Params) => {
  const t = new UriTemplate(template);
  return t.fill(params);
};
