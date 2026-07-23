import { MessageType } from "./types/message";

const tokenInput = document.getElementById("token") as HTMLInputElement;

const saveButton = document.getElementById("save")!;

const generateButton = document.getElementById("generate")!;

saveButton.onclick = () => {
  parent.postMessage(
    {
      pluginMessage: {
        type: MessageType.SAVE_TOKEN,

        payload: tokenInput.value,
      },
    },
    "*"
  );
};

generateButton.onclick = () => {
  parent.postMessage(
    {
      pluginMessage: {
        type: MessageType.CREATE_CARD,
      },
    },
    "*"
  );
};

window.onmessage = (event) => {
  const msg = event.data.pluginMessage;

  switch (msg.type) {
    case MessageType.TOKEN_LOADED:
      tokenInput.value = msg.payload;

      break;
  }
};
