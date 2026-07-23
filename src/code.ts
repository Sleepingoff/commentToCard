import { CommentService } from "./services/CommentService";
import { SelectionService } from "./services/SelectionService";
import { SettingsService } from "./services/SettingsService";
import { MessageType } from "./types/message";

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
      const selectedNode = selectionService.getSelectedNode();
      const rect = selectionService.getNodeRect(selectedNode);

      figma.notify(
        `${comments.length}개의 댓글을 불러왔고, ${Math.round(rect.width)}x${Math.round(
          rect.height
        )} 영역을 선택했습니다.`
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
