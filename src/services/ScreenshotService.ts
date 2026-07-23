export class ScreenshotService {
  async createImage(node: SceneNode): Promise<Image> {
    const bytes = await node.exportAsync({
      format: "PNG",
      constraint: {
        type: "SCALE",
        value: 2,
      },
    });

    return figma.createImage(bytes);
  }
}
