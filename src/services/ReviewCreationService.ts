import { CardFactory } from "../factories/CardFactory";
import { ReviewFactory } from "../factories/ReviewFactory";
import { CommentFilterService } from "./CommentFilterService";
import { CommentService } from "./CommentService";
import { ScreenshotService } from "./ScreenshotService";
import { SelectionService } from "./SelectionService";
import { loadFonts } from "../utils/fonts";

export class ReviewCreationService {
  constructor(
    private readonly selectionService: SelectionService,
    private readonly commentFilterService: CommentFilterService,
    private readonly screenshotService: ScreenshotService
  ) {}

  async create(token: string, fileKey: string): Promise<FrameNode> {
    const commentService = new CommentService(token);
    const selectedNode = this.selectionService.getSelectedNode();
    const rect = this.selectionService.getNodeRect(selectedNode);
    const comments = await commentService.getComments(fileKey);
    const filteredComments = this.commentFilterService.filterInRect(comments, rect);

    if (filteredComments.length === 0) {
      throw new Error("선택한 레이어 안에서 위치가 매칭되는 댓글을 찾지 못했습니다.");
    }

    await loadFonts();

    const review = ReviewFactory.create();
    const image = await this.screenshotService.createImage(selectedNode);

    review.appendChild(
      CardFactory.create(selectedNode.name || "Selection Review", filteredComments, image, rect)
    );

    review.x = rect.x + rect.width + 100;
    review.y = rect.y;

    figma.viewport.scrollAndZoomIntoView([selectedNode, review]);
    figma.notify(
      `${comments.length}개 중 ${filteredComments.length}개의 댓글이 선택 영역 안에 있습니다.`
    );

    return review;
  }
}
