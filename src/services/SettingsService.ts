export class SettingsService {
  private readonly patKey = "pat";
  private readonly fileUrlKey = "fileUrl";

  async getPat(): Promise<string> {
    const token = await figma.clientStorage.getAsync(this.patKey);

    return token || "";
  }

  async getFileUrl(): Promise<string> {
    const fileUrl = await figma.clientStorage.getAsync(this.fileUrlKey);

    return fileUrl || "";
  }

  async saveSettings(token: string, fileUrl: string): Promise<void> {
    await figma.clientStorage.setAsync(this.patKey, token);
    await figma.clientStorage.setAsync(this.fileUrlKey, fileUrl);
  }
}
