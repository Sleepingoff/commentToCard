const MessageType = {
  SAVE_TOKEN: "SAVE_TOKEN",
  TOKEN_LOADED: "TOKEN_LOADED",
  CREATE_CARD: "CREATE_CARD",
} as const;

window.addEventListener("DOMContentLoaded", () => {
  const tokenInput = document.getElementById("token");
  const saveButton = document.getElementById("save");
  const generateButton = document.getElementById("generate");

  if (
    !(tokenInput instanceof HTMLInputElement) ||
    !(saveButton instanceof HTMLButtonElement) ||
    !(generateButton instanceof HTMLButtonElement)
  ) {
    console.error("UI elements are not available");

    return;
  }

  saveButton.addEventListener("click", () => {
    console.log("save");
    parent.postMessage(
      {
        pluginMessage: {
          type: MessageType.SAVE_TOKEN,

          payload: tokenInput.value,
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
      case MessageType.TOKEN_LOADED:
        tokenInput.value = msg.payload ?? "";

        break;
    }
  };
});
