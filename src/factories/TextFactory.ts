export class TextFactory {
  static create(text: string, size = 12, bold = false, width?: number): TextNode {
    const node = figma.createText();

    node.characters = text;
    node.fontName = { family: "Inter", style: bold ? "Bold" : "Regular" };
    node.fontSize = size;
    node.fills = [
      {
        type: "SOLID",
        color: bold
          ? { r: 0.11, g: 0.14, b: 0.19 }
          : { r: 0.29, g: 0.33, b: 0.39 },
      },
    ];

    if (typeof width === "number") {
      node.textAutoResize = "HEIGHT";
      node.resize(width, node.height);
    }

    return node;
  }
}
