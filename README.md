**Reproduction for <https://github.com/comarkdown/comark/issues/199>**

## Description

Heading `id`s for subsequent lower-level headings are incorrectly accumulating and concatenating the `id`s of preceding headings instead of being generated independently.

## Steps to reproduce

1. Install the dependencies: `npm ci`.
1. Run the main script: `npm run main`.
1. Observe the output to verify that the heading IDs are malformed.

## Expected Output

```html
<h1 id="h1-heading">h1 Heading</h1>
<h2 id="h2-heading">h2 Heading</h2>
<h3 id="h3-heading">h3 Heading</h3>
<h4 id="h4-heading">h4 Heading</h4>
<h5 id="h5-heading">h5 Heading</h5>
<h6 id="h6-heading">h6 Heading</h6>
```

## Actual Output

```html
<h1 id="h1-heading">h1 Heading</h1>
<h2 id="h2-heading">h2 Heading</h2>
<h3 id="h2-heading-h3-heading">h3 Heading</h3>
<h4 id="h2-heading-h3-heading-h4-heading">h4 Heading</h4>
<h5 id="h2-heading-h3-heading-h4-heading-h5-heading">h5 Heading</h5>
<h6 id="h2-heading-h3-heading-h4-heading-h5-heading-h6-heading">h6 Heading</h6>
```
