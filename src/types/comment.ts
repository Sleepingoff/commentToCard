export interface CommentPoint {
  x: number;
  y: number;
}

export interface CommentRegionSize {
  region_width: number;
  region_height: number;
  comment_pin_corner?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}

export interface CommentClientMetaWithPoint extends CommentPoint {}

export interface CommentClientMetaWithRegion
  extends CommentPoint,
    CommentRegionSize {}

export interface CommentClientMetaWithNodeOffset {
  node_id: string;
  node_offset: CommentPoint;
}

export interface CommentClientMetaWithNodeOffsetRegion
  extends CommentClientMetaWithNodeOffset,
    CommentRegionSize {}

export interface CommentRegion {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Comment {
  id: string;

  message: string;

  created_at: string;

  resolved_at?: string;

  user: {
    id: string;

    handle: string;

    img_url: string;
  };

  client_meta?:
    | CommentClientMetaWithPoint
    | CommentClientMetaWithRegion
    | CommentClientMetaWithNodeOffset
    | CommentClientMetaWithNodeOffsetRegion;
}

export interface CommentListResponse {
  comments: Comment[];
}
