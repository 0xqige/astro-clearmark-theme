import { HeadingSlugger } from "../utils/headingSlug";

type HastNode = {
  type?: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

const isHeadingElement = (node: HastNode) =>
  node.type === "element" &&
  typeof node.tagName === "string" &&
  /^h[2-6]$/.test(node.tagName);

const getNodeText = (node: HastNode): string => {
  if (node.type === "text") {
    return node.value ?? "";
  }

  if (!Array.isArray(node.children)) {
    return "";
  }

  return node.children.map(getNodeText).join("");
};

const visit = (node: HastNode, callback: (currentNode: HastNode) => void) => {
  callback(node);

  if (!Array.isArray(node.children)) {
    return;
  }

  for (const child of node.children) {
    visit(child, callback);
  }
};

const rehypeHeadingSlug = () => {
  return (tree: HastNode) => {
    const slugger = new HeadingSlugger();

    visit(tree, node => {
      if (!isHeadingElement(node)) {
        return;
      }

      node.properties = {
        ...node.properties,
        id: slugger.slug(getNodeText(node)),
      };
    });
  };
};

export default rehypeHeadingSlug;
