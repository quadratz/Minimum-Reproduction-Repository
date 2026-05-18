// @ts-check
import { createRender } from "@comark/html";
import { strictEqual } from "node:assert/strict";

const input = `\
# h1 Heading
## h2 Heading
### h3 Heading
#### h4 Heading
##### h5 Heading
###### h6 Heading
`;

const expected = `\
<h1 id="h1-heading">h1 Heading</h1>
<h2 id="h2-heading">h2 Heading</h2>
<h3 id="h3-heading">h3 Heading</h3>
<h4 id="h4-heading">h4 Heading</h4>
<h5 id="h5-heading">h5 Heading</h5>
<h6 id="h6-heading">h6 Heading</h6>
`;

const render = createRender();
const html = await render(input);

strictEqual(html, expected);
