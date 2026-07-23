export class SettingsService {
  private readonly patKey = "pat";

  async getPat(): Promise<string> {
    return (await figma.clientStorage.getAsync(this.patKey)) ?? "";
  }

  async savePat(token: string): Promise<void> {
    await figma.clientStorage.setAsync(this.patKey, token);
  }
}
