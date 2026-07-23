import { Comment } from "../types/comment";
import { NodeRect } from "./SelectionService";

export class CommentFilterService {
  filterInRect(comments: Comment[], rect: NodeRect): Comment[] {
    return comments.filter((comment) => {
      const { x, y } = comment.client_meta;

      return (
        x >= rect.x &&
        x <= rect.x + rect.width &&
        y >= rect.y &&
        y <= rect.y + rect.height
      );
    });
  }
}
