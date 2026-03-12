import type { MusicTrack } from "@/lib/content-types";
import { RichBody } from "@/components/rich-body";

type MusicTrackViewProps = {
  track: MusicTrack;
};

export function MusicTrackView({ track }: MusicTrackViewProps) {
  return (
    <section className="page-section">
      <h1>{track.title}</h1>
      <p className="lead">{track.description}</p>

      <RichBody value={track.body} />

      {track.resources.length ? (
        <div className="resource-list">
          <h2>Ressources</h2>
          <ul>
            {track.resources.map((resource) => (
              <li key={`${track._id}-${resource.label}`}>
                {resource.url ? (
                  <a href={resource.url} target="_blank" rel="noreferrer">
                    {resource.label}
                  </a>
                ) : (
                  resource.label
                )}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {track.embedUrl ? (
        <div className="embed-wrap">
          <iframe
            title={track.title}
            src={track.embedUrl}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : null}
    </section>
  );
}
