import { CardFactory } from "./factories/CardFactory";
import { ReviewFactory } from "./factories/ReviewFactory";
import { CommentFilterService } from "./services/CommentFilterService";
import { CommentService } from "./services/CommentService";
import { SelectionService } from "./services/SelectionService";
import { SettingsService } from "./services/SettingsService";
import { ScreenshotService } from "./services/ScreenshotService";
import { MessageType } from "./types/message";
import { loadFonts } from "./utils/fonts";

figma.showUI(__html__, {
  width: 420,

  height: 260,
});

loadToken();

const settingsService = new SettingsService();

figma.ui.onmessage = async (msg) => {
  switch (msg.type) {
    case MessageType.SAVE_TOKEN:
      await settingsService.savePat(msg.payload);

      figma.notify("Saved");

      break;

    case MessageType.CREATE_CARD:
      const token = await settingsService.getPat();

      if (!token) {
        figma.notify("PAT를 먼저 입력하세요.");

        return;
      }

      const commentService = new CommentService(token);
      const comments = await commentService.getComments(figma.fileKey!);
      const selectionService = new SelectionService();
      const commentFilterService = new CommentFilterService();
      const screenshotService = new ScreenshotService();
      const selectedNode = selectionService.getSelectedNode();
      const rect = selectionService.getNodeRect(selectedNode);
      const filteredComments = commentFilterService.filterInRect(comments, rect);
      await loadFonts();

      const review = ReviewFactory.create();
      const image = await screenshotService.createImage(selectedNode);

      filteredComments.forEach((comment) => {
        review.appendChild(CardFactory.create(comment, image, rect));
      });

      review.x = rect.x + rect.width + 100;
      review.y = rect.y;

      figma.viewport.scrollAndZoomIntoView([selectedNode, review]);

      figma.notify(
        `${comments.length}개 중 ${filteredComments.length}개의 댓글이 선택 영역 안에 있습니다.`
      );
      break;
  }
};

async function loadToken() {
  const token = await settingsService.getPat();

  figma.ui.postMessage({
    type: MessageType.TOKEN_LOADED,
    payload: token,
  });
}
