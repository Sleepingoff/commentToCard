export class SettingsService {
  private readonly patKey = "pat";

  async getPat(): Promise<string> {
    const token = await figma.clientStorage.getAsync(this.patKey);

    return token || "";
  }

  async savePat(token: string): Promise<void> {
    await figma.clientStorage.setAsync(this.patKey, token);
  }
}
