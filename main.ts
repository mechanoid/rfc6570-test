import { UriTemplate } from "uri-templates-es";

type Params = {
  param1?: string;
  param2?: string;
};

export const expand = (template: string, params: Params) => {
  const t = new UriTemplate(template);
  return t.fill(params);
};
