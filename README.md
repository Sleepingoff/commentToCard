# commentToCard

`commentToCard` is an open-source Figma plugin that turns comments inside a selected layer area into a structured review card.

The plugin reads comments from the Figma REST API, matches them to the selected layer, captures a screenshot of that area, and generates a review layout with:

- one combined card per selected layer
- numbered comment markers on the preview
- dashed region outlines for area comments
- connector lines between markers and comment bubbles

## What It Does

- Saves a Figma Personal Access Token locally with `clientStorage`
- Loads file comments through the Figma REST API
- Resolves both point comments and region comments
- Filters comments that belong to the selected layer area
- Generates a review frame next to the selected layer
- Groups multiple matched comments into one review card

## Project Status

Current implementation includes:

- plugin UI for token input and review generation
- local PAT storage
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
2. Load the plugin in Figma.
3. Save the token in the plugin UI.
4. Select a layer on the canvas.
5. Run `Generate Review`.

## Open Source

This project is open source and intended to be shared, inspected, and extended.

## Built With Codex

This plugin was developed through iterative collaboration with OpenAI Codex.
