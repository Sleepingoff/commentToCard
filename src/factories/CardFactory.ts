import { PositionedComment } from "../services/CommentFilterService";
import { NodeRect } from "../services/SelectionService";
import { CommentPoint, CommentRegion } from "../types/comment";
import { TextFactory } from "./TextFactory";

interface PreviewMetrics {
  width: number;
  height: number;
}

export class CardFactory {
  private static readonly previewWidth = 280;
  private static readonly bubbleWidth = 240;
  private static readonly boardGap = 88;

  static create(
    title: string,
    comments: PositionedComment[],
    image: Image,
    rect: NodeRect
  ): FrameNode {
    const card = figma.createFrame();

    card.name = title;
    card.layoutMode = "VERTICAL";
    card.primaryAxisSizingMode = "AUTO";
    card.counterAxisSizingMode = "AUTO";
    card.paddingTop = 20;
    card.paddingRight = 20;
    card.paddingBottom = 20;
    card.paddingLeft = 20;
    card.itemSpacing = 16;
    card.cornerRadius = 20;
    card.strokes = [
      {
        type: "SOLID",
        color: { r: 0.86, g: 0.89, b: 0.94 },
      },
    ];
    card.fills = [
      {
        type: "SOLID",
        color: { r: 1, g: 1, b: 1 },
      },
    ];
    card.effects = [
      {
        type: "DROP_SHADOW",
        color: { r: 0.11, g: 0.14, b: 0.19, a: 0.12 },
        offset: { x: 0, y: 12 },
        radius: 28,
        spread: 0,
        visible: true,
        blendMode: "NORMAL",
        showShadowBehindNode: true,
      },
    ];

    card.appendChild(TextFactory.create(title, 16, true));
    card.appendChild(TextFactory.create(`${comments.length} comments`, 11));
    card.appendChild(this.createBoard(image, comments, rect));

    return card;
  }

  private static createBoard(
    image: Image,
    comments: PositionedComment[],
    rect: NodeRect
  ): FrameNode {
    const board = figma.createFrame();
    const previewMetrics = this.getPreviewMetrics(rect);
    const preview = this.createPreview(image, previewMetrics);
    const bubbleX = previewMetrics.width + this.boardGap;
    const yPositions = comments.map((comment, index) =>
      this.getBubbleY(comment.position, rect, previewMetrics, index, comments.length)
    );
    const boardHeight = this.getBoardHeight(previewMetrics.height, yPositions);

    board.layoutMode = "NONE";
    board.clipsContent = false;
    board.fills = [];
    board.resize(
      previewMetrics.width + this.boardGap + this.bubbleWidth,
      boardHeight
    );

    preview.y = Math.max(0, (boardHeight - previewMetrics.height) / 2);
    board.appendChild(preview);

    comments.forEach((comment, index) => {
      const marker = this.createMarker(
        comment.position,
        rect,
        previewMetrics,
        index + 1,
        preview.y
      );

      if (comment.region) {
        preview.appendChild(
          this.createRegionOutline(
            comment.region,
            rect,
            previewMetrics.width,
            previewMetrics.height
          )
        );
      }

      preview.appendChild(marker);

      const bubble = this.createCommentBubble(comment, index + 1);
      bubble.x = bubbleX;
      bubble.y = yPositions[index];
      board.appendChild(bubble);

      const connector = this.createConnector(
        previewMetrics.width,
        preview.y + marker.y + marker.height / 2,
        bubbleX,
        bubble.y + bubble.height / 2
      );
      board.appendChild(connector);
    });

    return board;
  }

  private static createPreview(image: Image, metrics: PreviewMetrics): FrameNode {
    const preview = figma.createFrame();

    preview.resize(metrics.width, metrics.height);
    preview.cornerRadius = 12;
    preview.clipsContent = true;
    preview.fills = [
      {
        type: "IMAGE",
        imageHash: image.hash,
        scaleMode: "FILL",
      },
    ];

    return preview;
  }

  private static createMarker(
    position: CommentPoint,
    rect: NodeRect,
    metrics: PreviewMetrics,
    index: number,
    previewOffsetY: number
  ): FrameNode {
    const markerSize = 22;
    const relativeX = (position.x - rect.x) / rect.width;
    const relativeY = (position.y - rect.y) / rect.height;
    const marker = figma.createFrame();

    marker.resize(markerSize, markerSize);
    marker.cornerRadius = markerSize / 2;
    marker.x = Math.min(
      Math.max(relativeX * metrics.width - markerSize / 2, 0),
      metrics.width - markerSize
    );
    marker.y = Math.min(
      Math.max(relativeY * metrics.height - markerSize / 2, 0),
      metrics.height - markerSize
    );
    marker.layoutMode = "HORIZONTAL";
    marker.primaryAxisAlignItems = "CENTER";
    marker.counterAxisAlignItems = "CENTER";
    marker.fills = [
      {
        type: "SOLID",
        color: { r: 0.28, g: 0.33, b: 0.43 },
      },
    ];
    marker.strokes = [
      {
        type: "SOLID",
        color: { r: 1, g: 1, b: 1 },
      },
    ];
    marker.strokeWeight = 2;
    marker.appendChild(TextFactory.create(String(index), 11, true));

    return marker;
  }

  private static createRegionOutline(
    region: CommentRegion,
    rect: NodeRect,
    previewWidth: number,
    previewHeight: number
  ): RectangleNode {
    const outline = figma.createRectangle();
    const x = ((region.x - rect.x) / rect.width) * previewWidth;
    const y = ((region.y - rect.y) / rect.height) * previewHeight;
    const width = (region.width / rect.width) * previewWidth;
    const height = (region.height / rect.height) * previewHeight;

    outline.resize(Math.max(width, 2), Math.max(height, 2));
    outline.x = Math.min(Math.max(x, 0), previewWidth - outline.width);
    outline.y = Math.min(Math.max(y, 0), previewHeight - outline.height);
    outline.fills = [];
    outline.strokes = [
      {
        type: "SOLID",
        color: { r: 0.28, g: 0.33, b: 0.43 },
      },
    ];
    outline.strokeWeight = 2;
    outline.dashPattern = [8, 6];
    outline.cornerRadius = 6;

    return outline;
  }

  private static createConnector(
    previewWidth: number,
    startY: number,
    bubbleX: number,
    endY: number
  ): VectorNode {
    const line = figma.createVector();
    const startX = previewWidth;
    const endX = bubbleX;
    const midX = startX + 28;
    const path = `M ${startX} ${startY} L ${midX} ${startY} L ${endX} ${endY}`;

    line.vectorPaths = [
      {
        windingRule: "NONE",
        data: path,
      },
    ];
    line.strokes = [
      {
        type: "SOLID",
        color: { r: 0.33, g: 0.39, b: 0.49 },
      },
    ];
    line.strokeWeight = 2;
    line.strokeCap = "ROUND";
    line.strokeJoin = "ROUND";
    line.dashPattern = [8, 6];
    line.fills = [];

    return line;
  }

  private static createCommentBubble(
    positionedComment: PositionedComment,
    index: number
  ): FrameNode {
    const bubble = figma.createFrame();
    const badge = figma.createFrame();
    const content = figma.createFrame();

    bubble.layoutMode = "HORIZONTAL";
    bubble.primaryAxisSizingMode = "FIXED";
    bubble.counterAxisSizingMode = "AUTO";
    bubble.counterAxisAlignItems = "CENTER";
    bubble.itemSpacing = 12;
    bubble.paddingTop = 14;
    bubble.paddingRight = 16;
    bubble.paddingBottom = 14;
    bubble.paddingLeft = 14;
    bubble.cornerRadius = 28;
    bubble.resize(this.bubbleWidth, bubble.height || 88);
    bubble.fills = [
      {
        type: "SOLID",
        color: { r: 1, g: 1, b: 1 },
      },
    ];
    bubble.effects = [
      {
        type: "DROP_SHADOW",
        color: { r: 0.11, g: 0.14, b: 0.19, a: 0.12 },
        offset: { x: 0, y: 10 },
        radius: 22,
        spread: 0,
        visible: true,
        blendMode: "NORMAL",
        showShadowBehindNode: true,
      },
    ];

    badge.resize(32, 32);
    badge.cornerRadius = 16;
    badge.layoutMode = "HORIZONTAL";
    badge.primaryAxisAlignItems = "CENTER";
    badge.counterAxisAlignItems = "CENTER";
    badge.fills = [
      {
        type: "SOLID",
        color: { r: 0.2, g: 0.81, b: 0.62 },
      },
    ];
    badge.appendChild(TextFactory.create(String(index), 12, true));

    content.layoutMode = "VERTICAL";
    content.primaryAxisSizingMode = "AUTO";
    content.counterAxisSizingMode = "FIXED";
    content.itemSpacing = 4;
    content.resize(this.bubbleWidth - 74, 1);
    content.fills = [];
    content.appendChild(
      TextFactory.create(
        positionedComment.comment.user.handle || `Comment ${index}`,
        13,
        true
      )
    );
    content.appendChild(TextFactory.create(positionedComment.comment.message, 12));
    content.appendChild(
      TextFactory.create(
        this.getMetaText(positionedComment.position, positionedComment.region),
        10
      )
    );

    bubble.appendChild(badge);
    bubble.appendChild(content);

    return bubble;
  }

  private static getMetaText(
    position: CommentPoint,
    region?: CommentRegion
  ): string {
    if (!region) {
      return `(${Math.round(position.x)}, ${Math.round(position.y)})`;
    }

    return `(${Math.round(position.x)}, ${Math.round(position.y)}) ${Math.round(
      region.width
    )}x${Math.round(region.height)}`;
  }

  private static getPreviewMetrics(rect: NodeRect): PreviewMetrics {
    return {
      width: this.previewWidth,
      height: Math.max(140, Math.round((rect.height / rect.width) * this.previewWidth)),
    };
  }

  private static getBubbleY(
    position: CommentPoint,
    rect: NodeRect,
    metrics: PreviewMetrics,
    index: number,
    count: number
  ): number {
    const relativeY = (position.y - rect.y) / rect.height;
    const alignedY = relativeY * metrics.height - 44;
    const stagger = count > 1 ? index * 10 : 0;

    return Math.max(0, alignedY + stagger);
  }

  private static getBoardHeight(previewHeight: number, yPositions: number[]): number {
    const lastBubbleBottom =
      yPositions.length > 0 ? Math.max(...yPositions) + 96 : previewHeight;

    return Math.max(previewHeight, lastBubbleBottom);
  }
}
