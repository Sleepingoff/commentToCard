import { Comment, CommentPoint, CommentRegion } from "../types/comment";
import { NodeRect } from "./SelectionService";

export interface PositionedComment {
  comment: Comment;
  position: CommentPoint;
  region?: CommentRegion;
}

export class CommentFilterService {
  filterInRect(comments: Comment[], rect: NodeRect): PositionedComment[] {
    return comments.flatMap((comment) => {
      const resolved = this.resolvePosition(comment);

      if (!resolved) {
        return [];
      }

      const isInside = resolved.region
        ? this.intersects(rect, resolved.region)
        : resolved.position.x >= rect.x &&
          resolved.position.x <= rect.x + rect.width &&
          resolved.position.y >= rect.y &&
          resolved.position.y <= rect.y + rect.height;

      return isInside
        ? [
            {
              comment,
              position: resolved.position,
              region: resolved.region,
            },
          ]
        : [];
    });
  }

  private resolvePosition(
    comment: Comment
  ): { position: CommentPoint; region?: CommentRegion } | null {
    const meta = comment.client_meta;

    if (!meta) {
      return null;
    }

    if ("x" in meta && "y" in meta) {
      const position = { x: meta.x, y: meta.y };

      return {
        position,
        region: this.getRegionFromAnchor(position, meta),
      };
    }

    if (!("node_id" in meta) || !("node_offset" in meta)) {
      return null;
    }

    const node = this.getNodeById(meta.node_id);

    if (!node) {
      return null;
    }

    const transform = "absoluteTransform" in node ? node.absoluteTransform : null;

    if (!transform) {
      return null;
    }

    const position = {
      x: transform[0][2] + meta.node_offset.x,
      y: transform[1][2] + meta.node_offset.y,
    };

    return {
      position,
      region: this.getRegionFromAnchor(position, meta),
    };
  }

  private getRegionFromAnchor(
    anchor: CommentPoint,
    meta: Comment["client_meta"]
  ): CommentRegion | undefined {
    if (
      !meta ||
      !("region_width" in meta) ||
      !("region_height" in meta) ||
      typeof meta.region_width !== "number" ||
      typeof meta.region_height !== "number"
    ) {
      return undefined;
    }

    const width = meta.region_width;
    const height = meta.region_height;
    const pinCorner = meta.comment_pin_corner ?? "bottom-right";

    switch (pinCorner) {
      case "top-left":
        return { x: anchor.x, y: anchor.y, width, height };
      case "top-right":
        return { x: anchor.x - width, y: anchor.y, width, height };
      case "bottom-left":
        return { x: anchor.x, y: anchor.y - height, width, height };
      case "bottom-right":
      default:
        return { x: anchor.x - width, y: anchor.y - height, width, height };
    }
  }

  private intersects(rect: NodeRect, region: CommentRegion): boolean {
    return !(
      region.x + region.width < rect.x ||
      region.x > rect.x + rect.width ||
      region.y + region.height < rect.y ||
      region.y > rect.y + rect.height
    );
  }

  private getNodeById(nodeId: string): SceneNode | null {
    const candidates = [nodeId, nodeId.replace(/-/g, ":")];

    for (const candidate of candidates) {
      const node = figma.getNodeById(candidate);

      if (node && "type" in node) {
        return node as SceneNode;
      }
    }

    return null;
  }
}
