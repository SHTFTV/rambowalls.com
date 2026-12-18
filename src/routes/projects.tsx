import {searchProjects,hivePath} from "../lib/project-search";
import { pageCard } from "../lib/page-cards";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { PROJECT_CATEGORIES, PROJECT_PHOTOS, type ProjectCategory } from "../lib/projects";

const BASE_URL = "https://www.rambowalls.com";
const PAGE_URL = `${BASE_URL}/projects`;
const OG_IMAGE = `${BASE_URL}/projects/rwc-featured/microsoft-acoustic-clouds-wide.jpg`;

const gallerySchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${PAGE_URL}#page`,
      url: PAGE_URL,
      name: "Rambo Walls & Ceilings Project Gallery",
      description:
        "Real Rambo Walls & Ceilings project photographs showing acoustic ceilings, suspended ceilings, specialty systems, drywall and steel stud framing.",
      isPartOf: { "@id": `${BASE_URL}/#website` },
      about: { "@id": `${BASE_URL}/#business` },
      primaryImageOfPage: { "@id": `${OG_IMAGE}#image` },
      mainEntity: { "@id": `${PAGE_URL}#gallery` },
    },
    {
      "@type": "ImageGallery",
      "@id": `${PAGE_URL}#gallery`,
      name: "Rambo Walls & Ceilings completed work and construction gallery",
      associatedMedia: PROJECT_PHOTOS.map((photo, index) => ({
        "@type": "ImageObject",
        "@id": `${BASE_URL}${photo.src}#image`,
        contentUrl: `${BASE_URL}${photo.src}`,
        url: `${BASE_URL}${photo.src}`,
        caption: photo.alt,
        name: photo.title ?? `Rambo Walls & Ceilings project photograph ${index + 1}`,
        representativeOfPage: index === 1,
        ...(photo.project ? { about: photo.project } : {}),
        ...(photo.location ? { contentLocation: { "@type": "Place", name: photo.location } } : {}),
      })),
    },
  ],
};

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      {
        title:
          "Project Gallery | Acoustic Ceilings, Drywall & Steel Stud Framing | Rambo Walls & Ceilings",
      },
      {
        name: "description",
        content:
          "Browse real Rambo Walls & Ceilings project photos: acoustic panels, T-bar and suspended ceilings, specialty ceilings, drywall and steel stud framing across commercial interiors.",
      },
      {
        property: "og:title",
        content: "Rambo Walls & Ceilings — Real Project Gallery",
      },
      {
        property: "og:description",
        content:
          "Real project photographs covering acoustic systems, suspended ceilings, specialty ceilings and commercial interior framing.",
      },
      { property: "og:url", content: PAGE_URL },
      { property: "og:type", content: "website" },
      { property: "og:image", content: pageCard("/projects").image },
      {
        property: "og:image:alt",
        content: pageCard("/projects").alt,
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Rambo Walls & Ceilings — Real Project Gallery",
      },
      {
        name: "twitter:description",
        content:
          "Acoustic ceilings, T-bar systems, specialty ceilings and steel stud framing from real Rambo projects.",
      },
      { name: "twitter:image", content: pageCard("/projects").image },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(gallerySchema),
      },
    ],
  }),
  component: ProjectsPage,
});

type Filter = "All work" | ProjectCategory;

function ProjectsPage() {
  const [filter, setFilter] = useState<Filter>("All work");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const [query,setQuery]=useState("");
  const {active,results:stories,showHive,groups:projectGroups,matchedPhotos}=useMemo(()=>searchProjects(query),[query]);
  const count=stories.length+Number(showHive);
  const visiblePhotos = useMemo(
    () =>
      filter === "All work"
        ? matchedPhotos
        : matchedPhotos.filter((photo) => photo.category === filter),
    [filter,matchedPhotos],
  );

  const selectedPhoto = selectedIndex === null ? null : visiblePhotos[selectedIndex];

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowRight") {
        setSelectedIndex((current) =>
          current === null ? 0 : (current + 1) % visiblePhotos.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setSelectedIndex((current) =>
          current === null ? 0 : (current - 1 + visiblePhotos.length) % visiblePhotos.length,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, visiblePhotos.length]);

  const changeFilter = (nextFilter: Filter) => {
    setFilter(nextFilter);
    setSelectedIndex(null);
  };

  return (
    <>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="font-display text-sm tracking-[0.2em]" style={{ color: "var(--brand)" }}>
            REAL RWC PROJECTS
          </p>
          <h1 className="mt-2 max-w-4xl text-5xl leading-none sm:text-7xl">Project gallery</h1>
          <div role="search" aria-label="Project gallery" className="mt-6 max-w-3xl">
            <label htmlFor="project-search" className="block font-semibold">Search projects and photos</label>
            <div className="mt-2 flex items-center gap-3">
              <input type="search" id="project-search" value={query} onChange={e=>{setQuery(e.target.value);changeFilter("All work")}} placeholder="Try The Hive, Langley or drywall" className="w-full min-w-0 rounded-lg border border-border bg-background px-4 py-3 text-base text-foreground focus-visible:outline-2 focus-visible:outline-offset-2"/>
              {query&&<button type="button" className="px-2 py-3 font-semibold underline" onClick={()=>{setQuery("");changeFilter("All work");document.getElementById("project-search")?.focus()}}>Clear</button>}
            </div>
            <p role="status" className="mt-3 text-sm text-muted-foreground">{count} {count===1?"project record":"project records"} · {matchedPhotos.length>0?<a className="underline" href="#all-project-photos" onClick={()=>document.getElementById("all-project-photos")?.setAttribute("open","")}>{matchedPhotos.length} {matchedPhotos.length===1?"photo":"photos"}</a>:"0 photos"}</p>
            {active&&!count&&!matchedPhotos.length&&<p className="mt-4">No matches. Try a shorter project name, city or material.</p>}
          </div>
        </div>
      </section>

      <section hidden={count===0} className="mx-auto max-w-7xl px-4 py-8 sm:px-6" aria-labelledby="project-stories-heading">
        <h2 id="project-stories-heading" className="text-3xl sm:text-4xl">{active?"Search results":"Project stories and archives"}</h2>
        {showHive && <a href={hivePath} className="mt-8 grid items-center overflow-hidden rounded-lg border border-border sm:grid-cols-2"><img src="/projects/hive-langley/curved-recess.jpg" alt="Broad recessed wall with two rounded upper corners at The Hive in Langley." width="2000" height="1126" className="w-full h-auto" /><div className="p-6"><p className="text-sm uppercase tracking-widest">Langley · December 16, 2026</p><h3 className="mt-2 text-3xl">The Hive</h3><p className="mt-3">Drywall installation and finishing around arched openings and a curved recess.</p><p className="mt-4 underline">View all eight progress photos →</p></div></a>}
        <nav aria-label="Browse project types" className="mt-6 flex flex-wrap gap-3">{projectGroups.map(group=><a key={group} className="rounded-full border border-border px-4 py-3 font-semibold text-sm" href={`#${group.toLowerCase().replace(/[^a-z]+/g,'-')}`}>{group} ↓</a>)}</nav>
        {projectGroups.map(group=><section key={group} id={group.toLowerCase().replace(/[^a-z]+/g,'-')} className="mt-14 scroll-mt-32"><div className="border-l-4 border-[var(--brand)] pl-5"><p className="text-xs uppercase tracking-widest text-muted-foreground">{stories.filter(p=>p.group===group).length} project records</p><h3 className="mt-2 text-3xl sm:text-4xl">{group}</h3></div>
        <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">{stories.filter(project=>project.group===group).map(project=><article key={project.slug} className="overflow-hidden rounded-xl border border-border bg-card"><a href={`/project/${project.slug}`}><img src={project.hero} alt={project.photos[0].alt} width="900" height="650" loading="lazy" className="h-64 w-full object-contain bg-black/5" /></a><div className="p-5"><p className="text-xs uppercase tracking-wider text-muted-foreground">{project.isArchive?'Archive collection':project.location==='Location not recorded'?'Project record':project.location}</p><h4 className="text-2xl mt-2"><a href={`/project/${project.slug}`}>{project.title}</a></h4><p className="mt-3 text-sm text-muted-foreground">{project.description}</p><a className="mt-5 inline-block font-bold underline" href={`/project/${project.slug}${project.video?"#project-video":"#project-images"}`}>{project.video?"Watch collage · photos & story →":"Photos & project story →"}</a><p className="mt-3 text-xs text-muted-foreground">Photos: Mason McKenzie / Rambo</p></div></article>)}</div></section>)}
      </section>
      <details hidden={active&&!matchedPhotos.length} key={active?"matches":"browse"} open={active} className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16" id="all-project-photos" style={{scrollMarginTop:"7rem"}}>
        <summary className="cursor-pointer rounded-lg border border-border bg-card px-5 py-4 text-xl font-semibold focus-visible:outline-2 focus-visible:outline-offset-2">
          {active?"Matching photos":"Browse all photos"} ({matchedPhotos.length})
        </summary>
        <p className="my-5 text-sm text-muted-foreground">Filter the photo collection by trade or open a photograph for a closer look.</p>
        <div className="flex flex-wrap gap-2" aria-label="Filter project photos">
          {(["All work", ...PROJECT_CATEGORIES] as Filter[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => changeFilter(item)}
              aria-pressed={filter === item}
              className="rounded-full border px-4 py-2 text-sm font-semibold transition-colors"
              style={
                filter === item
                  ? {
                      borderColor: "var(--brand)",
                      backgroundColor: "var(--brand)",
                      color: "var(--brand-foreground)",
                    }
                  : undefined
              }
            >
              {item}
            </button>
          ))}
        </div>

        <p className="mt-5 text-sm text-muted-foreground">
          Showing {visiblePhotos.length} {visiblePhotos.length === 1 ? "photo" : "photos"}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {visiblePhotos.map((photo, index) => (
            <div key={photo.src} className="overflow-hidden rounded-lg border border-border bg-card">
            <button
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="group overflow-hidden rounded-lg border border-border bg-card text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              aria-label={`Open photo ${index + 1}: ${photo.alt}`}
            >
              <div className="aspect-square overflow-hidden bg-muted">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  title={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              {(photo.title || photo.project) && (
                <div className="p-3">
                  {photo.title && <h2 className="text-base leading-tight">{photo.title}</h2>}
                  {photo.project && (
                    <p className="mt-1 text-xs text-muted-foreground">{photo.project}</p>
                  )}
                </div>
              )}
            </button>
            {photo.credit && <p className="px-3 pb-2 text-xs text-muted-foreground">{photo.credit}</p>}
            {photo.projectUrl && <a href={photo.projectUrl} className="block px-3 pb-4 text-sm font-semibold underline">Read the project story →</a>}
            </div>
          ))}
        </div>
      </details>

      {selectedPhoto && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 grid bg-black/95 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Project photo viewer"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedIndex(null);
          }}
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-black/70 text-2xl text-white hover:bg-white hover:text-black"
            aria-label="Close project photo"
          >
            ×
          </button>

          <button
            type="button"
            onClick={() =>
              setSelectedIndex((selectedIndex - 1 + visiblePhotos.length) % visiblePhotos.length)
            }
            className="absolute left-2 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-black/70 text-3xl text-white hover:bg-white hover:text-black sm:left-5"
            aria-label="Previous project photo"
          >
            ‹
          </button>

          <figure className="m-auto flex max-h-[calc(100vh-1.5rem)] max-w-[min(94vw,1400px)] flex-col items-center">
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              className="max-h-[calc(100vh-8rem)] max-w-full rounded-md object-contain"
            />
            <figcaption className="mt-3 max-w-3xl text-center text-sm text-white/80">
              {selectedPhoto.title && (
                <span className="font-semibold text-white">{selectedPhoto.title}. </span>
              )}
              {selectedPhoto.project && <span>{selectedPhoto.project}. </span>}
              <span>{selectedPhoto.alt}</span>
              {selectedPhoto.credit && <span className="block mt-2">{selectedPhoto.credit}</span>}
              {selectedPhoto.projectUrl && <a className="block mt-2 underline" href={selectedPhoto.projectUrl}>Read the project story →</a>}
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={() => setSelectedIndex((selectedIndex + 1) % visiblePhotos.length)}
            className="absolute right-2 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-black/70 text-3xl text-white hover:bg-white hover:text-black sm:right-5"
            aria-label="Next project photo"
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
