export class ReviewFactory {
  static create(): FrameNode {
    const review = figma.createFrame();

    review.name = "Review";
    review.layoutMode = "VERTICAL";
    review.primaryAxisSizingMode = "AUTO";
    review.counterAxisSizingMode = "AUTO";
    review.paddingTop = 24;
    review.paddingRight = 24;
    review.paddingBottom = 24;
    review.paddingLeft = 24;
    review.itemSpacing = 16;
    review.cornerRadius = 20;
    review.fills = [
      {
        type: "SOLID",
        color: { r: 0.95, g: 0.97, b: 1 },
      },
    ];

    figma.currentPage.appendChild(review);

    return review;
  }
}
