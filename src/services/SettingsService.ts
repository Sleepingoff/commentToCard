export class SettingsService {
  private readonly patKey = "pat";
  private readonly fileKeyKey = "fileKey";

  async getPat(): Promise<string> {
    const token = await figma.clientStorage.getAsync(this.patKey);

    return token || "";
  }

  async getFileKey(): Promise<string> {
    const fileKey = await figma.clientStorage.getAsync(this.fileKeyKey);

    return fileKey || "";
  }

  async saveSettings(token: string, fileKey: string): Promise<void> {
    await figma.clientStorage.setAsync(this.patKey, token);
    await figma.clientStorage.setAsync(this.fileKeyKey, fileKey);
  }
}
