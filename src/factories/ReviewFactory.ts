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

    figma.currentPage.appendChild(review);

    return review;
  }
}
