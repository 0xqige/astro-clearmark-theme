import { HeadingSlugger } from "../utils/headingSlug";

type MdastNode = {
  type?: string;
  value?: string;
  alt?: string | null;
  children?: MdastNode[];
  data?: {
    id?: string;
    hProperties?: Record<string, unknown>;
  };
};

const getNodeText = (node: MdastNode): string => {
  if (typeof node.value === "string") {
    return node.value;
  }

  if (typeof node.alt === "string") {
    return node.alt;
  }

  if (!Array.isArray(node.children)) {
    return "";
  }

  return node.children.map(getNodeText).join("");
};

const visit = (node: MdastNode, callback: (currentNode: MdastNode) => void) => {
  callback(node);

  if (!Array.isArray(node.children)) {
    return;
  }

  for (const child of node.children) {
    visit(child, callback);
  }
};

const remarkHeadingSlug = () => {
  return (tree: unknown) => {
    const slugger = new HeadingSlugger();

    visit(tree as MdastNode, node => {
      if (node.type !== "heading") {
        return;
      }

      const id = slugger.slug(getNodeText(node));

      node.data = {
        ...node.data,
        id,
        hProperties: {
          ...node.data?.hProperties,
          id,
        },
      };
    });
  };
};

export default remarkHeadingSlug;
