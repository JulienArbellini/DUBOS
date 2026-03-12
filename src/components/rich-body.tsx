import { PortableText } from "@portabletext/react";
import type { TypedObject } from "@portabletext/types";

type PortableChild = {
  text?: string;
};

type PortableLikeBlock = {
  _type?: string;
  children?: PortableChild[];
};

type RichBodyProps = {
  value: Array<string | PortableLikeBlock>;
};

function isPortableBlock(item: string | PortableLikeBlock): item is PortableLikeBlock {
  return typeof item === "object" && item !== null;
}

function isTypedObject(item: PortableLikeBlock): item is TypedObject {
  return typeof item._type === "string";
}

export function RichBody({ value }: RichBodyProps) {
  if (!value.length) {
    return null;
  }

  const hasPortableBlocks = value.some(isPortableBlock);

  if (hasPortableBlocks) {
    const portableBlocks = (value as Array<string | PortableLikeBlock>)
      .filter(isPortableBlock)
      .filter(isTypedObject);

    return (
      <div className="prose">
        <PortableText value={portableBlocks} />
      </div>
    );
  }

  return (
    <div className="prose">
      {(value as string[]).map((line) => (
        <p key={line}>{line}</p>
      ))}
    </div>
  );
}
