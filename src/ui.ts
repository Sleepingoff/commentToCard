const MessageType = {
  SAVE_SETTINGS: "SAVE_SETTINGS",
  SETTINGS_LOADED: "SETTINGS_LOADED",
  CREATE_CARD: "CREATE_CARD",
} as const;

window.addEventListener("DOMContentLoaded", () => {
  const tokenInput = document.getElementById("token");
  const fileUrlInput = document.getElementById("file-url");
  const saveButton = document.getElementById("save");
  const generateButton = document.getElementById("generate");

  if (
    !(tokenInput instanceof HTMLInputElement) ||
    !(fileUrlInput instanceof HTMLInputElement) ||
    !(saveButton instanceof HTMLButtonElement) ||
    !(generateButton instanceof HTMLButtonElement)
  ) {
    console.error("UI elements are not available");

    return;
  }

  saveButton.addEventListener("click", () => {
    parent.postMessage(
      {
        pluginMessage: {
          type: MessageType.SAVE_SETTINGS,
          payload: {
            token: tokenInput.value,
            fileUrl: fileUrlInput.value,
          },
        },
      },
      "*"
    );
  });

  generateButton.addEventListener("click", () => {
    parent.postMessage(
      {
        pluginMessage: {
          type: MessageType.CREATE_CARD,
        },
      },
      "*"
    );
  });

  window.onmessage = (event) => {
    const msg = event.data?.pluginMessage;

    if (!msg?.type) {
      return;
    }

    switch (msg.type) {
      case MessageType.SETTINGS_LOADED:
        tokenInput.value = msg.payload?.token ?? "";
        fileUrlInput.value = msg.payload?.fileUrl ?? "";

        break;
    }
  };
});
