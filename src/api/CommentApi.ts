import { Comment, CommentListResponse } from "../types/comment";
import { FigmaApi } from "./FigmaApi";

export class CommentApi {
  constructor(private readonly api: FigmaApi) {}

  async getComments(fileKey: string): Promise<Comment[]> {
    const response = await this.api.request<CommentListResponse>(
      `/files/${fileKey}/comments`
    );

    return response.comments;
  }
}
