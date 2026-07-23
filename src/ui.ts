const MessageType = {
  SAVE_SETTINGS: "SAVE_SETTINGS",
  SETTINGS_LOADED: "SETTINGS_LOADED",
  SETTINGS_SAVED: "SETTINGS_SAVED",
  CREATE_CARD: "CREATE_CARD",
  ERROR: "ERROR",
} as const;

window.addEventListener("DOMContentLoaded", () => {
  const tokenInput = document.getElementById("token");
  const fileUrlInput = document.getElementById("file-url");
  const saveButton = document.getElementById("save");
  const generateButton = document.getElementById("generate");
  const statusBadge = document.getElementById("status");
  const fileHint = document.getElementById("file-hint");
  const tokenHint = document.getElementById("token-hint");

  if (
    !(tokenInput instanceof HTMLInputElement) ||
    !(fileUrlInput instanceof HTMLInputElement) ||
    !(saveButton instanceof HTMLButtonElement) ||
    !(generateButton instanceof HTMLButtonElement) ||
    !(statusBadge instanceof HTMLSpanElement) ||
    !(fileHint instanceof HTMLSpanElement) ||
    !(tokenHint instanceof HTMLSpanElement)
  ) {
    console.error("UI elements are not available");

    return;
  }

  const extractFileKey = (input: string): string => {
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
  };

  const updateUiState = (message?: string) => {
    const hasToken = tokenInput.value.trim().length > 0;
    const fileKey = extractFileKey(fileUrlInput.value);
    const isReady = hasToken && Boolean(fileKey);

    tokenHint.textContent = hasToken ? "PAT ready" : "PAT required";
    fileHint.textContent = fileKey ? `Detected key: ${fileKey}` : "Paste a share link or file key";
    statusBadge.textContent = message ?? (isReady ? "Ready to generate" : "Needs setup");
    saveButton.disabled = !isReady;
    generateButton.disabled = !isReady;
  };

  saveButton.addEventListener("click", () => {
    parent.postMessage(
      {
        pluginMessage: {
          type: MessageType.SAVE_SETTINGS,
          payload: {
            token: tokenInput.value,
            fileInput: fileUrlInput.value,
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
          payload: {
            token: tokenInput.value,
            fileInput: fileUrlInput.value,
          },
        },
      },
      "*"
    );
  });

  tokenInput.addEventListener("input", () => updateUiState());
  fileUrlInput.addEventListener("input", () => updateUiState());

  window.onmessage = (event) => {
    const msg = event.data?.pluginMessage;

    if (!msg?.type) {
      return;
    }

    switch (msg.type) {
      case MessageType.SETTINGS_LOADED:
        tokenInput.value = msg.payload?.token ?? "";
        fileUrlInput.value = msg.payload?.fileKey ?? "";
        updateUiState("Saved settings loaded");

        break;

      case MessageType.SETTINGS_SAVED:
        tokenInput.value = msg.payload?.token ?? tokenInput.value;
        fileUrlInput.value = msg.payload?.fileKey ?? fileUrlInput.value;
        updateUiState("Settings saved");

        break;

      case MessageType.ERROR:
        updateUiState(msg.payload ?? "Something went wrong");

        break;
    }
  };

  updateUiState();
});
