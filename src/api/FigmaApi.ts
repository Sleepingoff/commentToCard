export class FigmaApi {
  constructor(private token: string) {}

  async request<T>(path: string): Promise<T> {
    const response = await fetch(
      `https://api.figma.com/v1${path}`,

      {
        headers: {
          "X-Figma-Token": this.token,
        },
      }
    );

    if (!response.ok) {
      throw new Error(await response.text());
    }

    return response.json();
  }
}
