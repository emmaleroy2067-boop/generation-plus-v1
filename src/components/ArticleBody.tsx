import React from "react";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";

// Rendu Portable Text minimal sans la dépendance @portabletext/react (à installer si besoin)
// Pour l'instant, rendu simple basé sur le type de bloc

type PortableTextBlock = {
  _type: string;
  _key: string;
  style?: string;
  children?: Array<{
    _key: string;
    _type: string;
    text: string;
    marks?: string[];
  }>;
  asset?: { _ref: string };
  alt?: string;
  caption?: string;
  listItem?: string;
};

interface ArticleBodyProps {
  blocs: PortableTextBlock[];
}

function renderInline(children: PortableTextBlock["children"]) {
  if (!children) return null;
  return children.map((span) => {
    let el: React.ReactNode = span.text;
    if (span.marks?.includes("strong")) el = <strong key={span._key}>{el}</strong>;
    if (span.marks?.includes("em")) el = <em key={span._key}>{el}</em>;
    return <React.Fragment key={span._key}>{el}</React.Fragment>;
  });
}

export function ArticleBody({ blocs }: ArticleBodyProps) {
  if (!blocs?.length) return null;

  return (
    <div className="article-body">
      {blocs.map((bloc) => {
        if (bloc._type === "block") {
          const style = bloc.style || "normal";
          const content = renderInline(bloc.children);

          if (style === "h2") return <h2 key={bloc._key}>{content}</h2>;
          if (style === "h3") return <h3 key={bloc._key}>{content}</h3>;
          if (style === "blockquote") return <blockquote key={bloc._key}>{content}</blockquote>;

          if (bloc.listItem === "bullet") {
            return <li key={bloc._key}>{content}</li>;
          }

          return <p key={bloc._key}>{content}</p>;
        }

        if (bloc._type === "image" && bloc.asset?._ref) {
          return (
            <figure key={bloc._key}>
              <Image
                src={urlFor(bloc).width(760).url()}
                alt={bloc.alt || ""}
                width={760}
                height={440}
                className="w-full rounded-sm"
              />
              {bloc.caption && <figcaption>{bloc.caption}</figcaption>}
            </figure>
          );
        }

        return null;
      })}
    </div>
  );
}
