import { CommentFilterService } from "./services/CommentFilterService";
import { ReviewCreationService } from "./services/ReviewCreationService";
import { SelectionService } from "./services/SelectionService";
import { SettingsService } from "./services/SettingsService";
import { ScreenshotService } from "./services/ScreenshotService";

const MessageType = {
  SAVE_TOKEN: "SAVE_TOKEN",
  TOKEN_LOADED: "TOKEN_LOADED",
  CREATE_CARD: "CREATE_CARD",
} as const;

figma.showUI(__html__, {
  width: 420,

  height: 260,
});

const settingsService = new SettingsService();
const reviewCreationService = new ReviewCreationService(
  new SelectionService(),
  new CommentFilterService(),
  new ScreenshotService()
);

loadToken();

figma.ui.onmessage = async (msg) => {
  try {
    switch (msg.type) {
      case MessageType.SAVE_TOKEN: {
        await settingsService.savePat(msg.payload);

        figma.notify("Saved");

        break;
      }

      case MessageType.CREATE_CARD: {
        const token = await settingsService.getPat();

        if (!token) {
          figma.notify("PAT를 먼저 입력하세요.");

          return;
        }

        const fileKey = figma.fileKey;

        if (!fileKey) {
          figma.notify("이 파일은 file key를 찾을 수 없습니다. Figma에 저장된 디자인 파일에서 다시 시도하세요.");

          return;
        }

        await reviewCreationService.create(token, fileKey);
        break;
      }
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "알 수 없는 오류가 발생했습니다.";

    console.error(error);
    figma.notify(message);
  }
};

async function loadToken() {
  const token = await settingsService.getPat();

  figma.ui.postMessage({
    type: MessageType.TOKEN_LOADED,
    payload: token,
  });
}
