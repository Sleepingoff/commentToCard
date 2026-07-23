import { CommentFilterService } from "./services/CommentFilterService";
import { ReviewCreationService } from "./services/ReviewCreationService";
import { SelectionService } from "./services/SelectionService";
import { SettingsService } from "./services/SettingsService";
import { ScreenshotService } from "./services/ScreenshotService";
import { MessageType } from "./types/message";

figma.showUI(__html__, {
  width: 420,

  height: 260,
});

loadToken();

const settingsService = new SettingsService();
const reviewCreationService = new ReviewCreationService(
  new SelectionService(),
  new CommentFilterService(),
  new ScreenshotService()
);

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

      await reviewCreationService.create(token, figma.fileKey!);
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
