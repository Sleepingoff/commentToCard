import { CommentFilterService } from "./services/CommentFilterService";
import { ReviewCreationService } from "./services/ReviewCreationService";
import { SelectionService } from "./services/SelectionService";
import { SettingsService } from "./services/SettingsService";
import { ScreenshotService } from "./services/ScreenshotService";

const MessageType = {
  SAVE_SETTINGS: "SAVE_SETTINGS",
  SETTINGS_LOADED: "SETTINGS_LOADED",
  CREATE_CARD: "CREATE_CARD",
} as const;

figma.showUI(__html__, {
  width: 520,
  height: 510,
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
      case MessageType.SAVE_SETTINGS: {
        await settingsService.saveSettings(
          msg.payload?.token ?? "",
          msg.payload?.fileUrl ?? ""
        );

        figma.notify("Settings saved");

        break;
      }

      case MessageType.CREATE_CARD: {
        const token = await settingsService.getPat();

        if (!token) {
          figma.notify("PAT를 먼저 입력하세요.");

          return;
        }

        const fileUrl = await settingsService.getFileUrl();
        const fileKey = extractFileKey(fileUrl);

        if (!fileKey) {
          figma.notify("공유 가능한 Figma file URL 또는 file key를 먼저 저장하세요.");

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
  const fileUrl = await settingsService.getFileUrl();

  figma.ui.postMessage({
    type: MessageType.SETTINGS_LOADED,
    payload: {
      token,
      fileUrl,
    },
  });
}

function extractFileKey(input: string): string {
  const value = input.trim();

  if (!value) {
    return "";
  }

  const directKeyMatch = value.match(/^[A-Za-z0-9]+$/);

  if (directKeyMatch) {
    return directKeyMatch[0];
  }

  const urlMatch = value.match(
    /figma\.com\/(?:file|design|proto|board)\/([A-Za-z0-9]+)/
  );

  return urlMatch?.[1] ?? "";
}
