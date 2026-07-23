export class TextFactory {
  static create(text: string, size = 12): TextNode {
    const node = figma.createText();

    node.characters = text;
    node.fontName = { family: "Inter", style: "Regular" };
    node.fontSize = size;

    return node;
  }
}
