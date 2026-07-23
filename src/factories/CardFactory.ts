import { Comment } from "../types/comment";
import { TextFactory } from "./TextFactory";

export class CardFactory {
  static create(comment: Comment): FrameNode {
    const card = figma.createFrame();

    card.name = `Comment ${comment.id}`;
    card.layoutMode = "VERTICAL";
    card.primaryAxisSizingMode = "AUTO";
    card.counterAxisSizingMode = "AUTO";
    card.paddingTop = 12;
    card.paddingRight = 12;
    card.paddingBottom = 12;
    card.paddingLeft = 12;
    card.itemSpacing = 8;
    card.cornerRadius = 12;
    card.strokes = [
      {
        type: "SOLID",
        color: { r: 0.85, g: 0.88, b: 0.92 },
      },
    ];
    card.fills = [
      {
        type: "SOLID",
        color: { r: 0.98, g: 0.99, b: 1 },
      },
    ];

    card.appendChild(TextFactory.create(comment.user.handle, 14, true));
    card.appendChild(TextFactory.create(comment.message, 12));
    card.appendChild(
      TextFactory.create(
        `(${Math.round(comment.client_meta.x)}, ${Math.round(comment.client_meta.y)})`,
        10
      )
    );

    return card;
  }
}
