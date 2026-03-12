import Image from "next/image";
import type { PortfolioItem } from "@/lib/content-types";

type PortfolioGridProps = {
  items: PortfolioItem[];
};

export function PortfolioGrid({ items }: PortfolioGridProps) {
  if (!items.length) {
    return <p>Aucun element de portfolio pour le moment.</p>;
  }

  return (
    <div className="portfolio-grid">
      {items.map((item) => (
        <article key={item._id} className="card">
          {item.imageUrl ? (
            <Image
              src={item.imageUrl}
              alt={item.title}
              width={960}
              height={540}
              className="card-image"
            />
          ) : null}
          <div className="card-body">
            <p className="kicker">{item.category === "jazz-records" ? "Jazz Records" : "Musique a l'image"}</p>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            {item.credits.length ? (
              <ul>
                {item.credits.map((credit) => (
                  <li key={`${item._id}-${credit}`}>{credit}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}
