export enum MessageType {
  READY = "READY",

  SAVE_TOKEN = "SAVE_TOKEN",

  LOAD_TOKEN = "LOAD_TOKEN",

  TOKEN_LOADED = "TOKEN_LOADED",

  CREATE_CARD = "CREATE_CARD",

  ERROR = "ERROR",
}

export interface PluginMessage<T = unknown> {
  type: MessageType;
  payload?: T;
}
