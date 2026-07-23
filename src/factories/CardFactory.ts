import { Comment } from "../types/comment";
import { NodeRect } from "../services/SelectionService";
import { TextFactory } from "./TextFactory";

export class CardFactory {
  static create(comment: Comment, image: Image, rect: NodeRect): FrameNode {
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
    card.appendChild(this.createPreview(image, comment, rect));
    card.appendChild(TextFactory.create(comment.message, 12));
    card.appendChild(
      TextFactory.create(
        `(${Math.round(comment.client_meta.x)}, ${Math.round(comment.client_meta.y)})`,
        10
      )
    );

    return card;
  }

  private static createPreview(
    image: Image,
    comment: Comment,
    rect: NodeRect
  ): FrameNode {
    const preview = figma.createFrame();
    const previewWidth = 240;
    const previewHeight = Math.max(120, Math.round((rect.height / rect.width) * previewWidth));
    const markerSize = 12;
    const relativeX = (comment.client_meta.x - rect.x) / rect.width;
    const relativeY = (comment.client_meta.y - rect.y) / rect.height;

    preview.resize(previewWidth, previewHeight);
    preview.cornerRadius = 10;
    preview.clipsContent = true;
    preview.fills = [
      {
        type: "IMAGE",
        imageHash: image.hash,
        scaleMode: "FILL",
      },
    ];

    const marker = figma.createEllipse();
    marker.resize(markerSize, markerSize);
    marker.x = Math.min(
      Math.max(relativeX * previewWidth - markerSize / 2, 0),
      previewWidth - markerSize
    );
    marker.y = Math.min(
      Math.max(relativeY * previewHeight - markerSize / 2, 0),
      previewHeight - markerSize
    );
    marker.fills = [
      {
        type: "SOLID",
        color: { r: 1, g: 0.23, b: 0.19 },
      },
    ];
    marker.strokes = [
      {
        type: "SOLID",
        color: { r: 1, g: 1, b: 1 },
      },
    ];
    marker.strokeWeight = 2;

    preview.appendChild(marker);

    return preview;
  }
}
