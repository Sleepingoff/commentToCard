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

  client_meta: {
    x: number;

    y: number;
  };
}

export interface CommentListResponse {
  comments: Comment[];
}
