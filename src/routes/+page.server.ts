import type { PageServerLoad } from "./$types.d.ts";
import { parse } from "comark";

const content = `\
::card{title="My Card"}
Default slot content.

#footer
Footer slot content.
::
`;

export const load: PageServerLoad = async () => {
  return {
    tree: await parse(content),
  };
};
