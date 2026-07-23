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
      figma.notify("Create Review");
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
