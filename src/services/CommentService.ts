import { Comment } from "../types/comment";
import { CommentApi } from "../api/CommentApi";
import { FigmaApi } from "../api/FigmaApi";

export class CommentService {
  private readonly commentApi: CommentApi;

  constructor(token: string) {
    this.commentApi = new CommentApi(new FigmaApi(token));
  }

  async getComments(fileKey: string): Promise<Comment[]> {
    return this.commentApi.getComments(fileKey);
  }
}
