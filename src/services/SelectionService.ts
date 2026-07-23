export interface NodeRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export class SelectionService {
  getSelectedNode(): SceneNode {
    const [selectedNode] = figma.currentPage.selection;

    if (!selectedNode) {
      throw new Error("Frame 또는 Section을 선택하세요.");
    }

    return selectedNode;
  }

  getNodeRect(node: SceneNode): NodeRect {
    if (!("absoluteRenderBounds" in node) || !node.absoluteRenderBounds) {
      throw new Error("선택한 노드의 경계를 계산할 수 없습니다.");
    }

    return {
      x: node.absoluteRenderBounds.x,
      y: node.absoluteRenderBounds.y,
      width: node.absoluteRenderBounds.width,
      height: node.absoluteRenderBounds.height,
    };
  }
}
