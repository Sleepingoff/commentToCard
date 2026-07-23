# commentToCard

`commentToCard` is an open-source Figma plugin that turns comments inside a selected layer area into a structured review card.

The plugin reads comments from the Figma REST API, matches them to the selected layer, captures a screenshot of that area, and generates a review layout with:

- one combined card per selected layer
- numbered comment markers on the preview
- dashed region outlines for area comments
- connector lines between markers and comment bubbles

## What It Does

- Saves a Figma Personal Access Token and file URL locally with `clientStorage`
- Loads file comments through the Figma REST API
- Resolves both point comments and region comments
- Filters comments that belong to the selected layer area
- Generates a review frame next to the selected layer
- Groups multiple matched comments into one review card

## Project Status

Current implementation includes:

- plugin UI for token input and review generation
- local PAT and file URL storage
- comment fetching
- layer-based selection and filtering
- screenshot preview generation
- grouped review card generation
- marker-to-comment connector layout

## Development

Install dependencies:

```bash
npm install
```

Build the plugin:

```bash
npm run build
```

The build outputs:

- `dist/code.js`
- `dist/ui.html`

## Usage

1. Create a Figma Personal Access Token with `file_comments:read`.
2. Copy the shareable Figma file URL for the file you want to review.
3. Load the plugin in Figma.
4. Save the token and file URL in the plugin UI.
5. Select a layer on the canvas.
6. Run `Generate Review`.

## Community Compatibility

This version is structured to be compatible with public Community distribution:

- it does not rely on `enablePrivatePluginApi`
- it does not require `figma.fileKey`
- it uses a user-provided Figma file URL or file key instead

For a more polished public product, the next step would be replacing PAT-based auth with an OAuth app flow.

## Open Source

This project is open source and intended to be shared, inspected, and extended.

## Built With Codex

This plugin was developed through iterative collaboration with OpenAI Codex.
