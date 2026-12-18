import stories from "./updated-project-stories";
import { PROJECT_PHOTOS } from "./projects";

export const hivePath = "/blog/the-hive-langley-drywall-installation-finishing";
const hiveText =
  "The Hive Langley BC drywall installation finishing arched openings curved recess";
export const projectGroups = [...new Set(stories.map((p) => p.group))];

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\bt[ -]?bar/g, "tbar")
    .replace(/\bdry[ -]wall/g, "drywall")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
const byImage = new Map<string, string>();
const records = stories.map((story) => {
  const text = normalize(
    [
      story.title,
      story.location,
      story.group,
      story.category,
      story.description,
      story.slug,
      ...story.photos.map((p) => p.alt),
    ].join(" "),
  );
  for (const p of story.photos) byImage.set(p.src, text);
  return { story, text };
});
const photos = PROJECT_PHOTOS.map((photo) => ({
  photo,
  text: normalize(
    [
      photo.title,
      photo.project,
      photo.location,
      photo.category,
      photo.alt,
      byImage.get(photo.src),
      photo.projectUrl === hivePath ? hiveText : "",
    ].join(" "),
  ),
}));
const hive = normalize(
  [
    hiveText,
    ...photos.filter((p) => p.photo.projectUrl === hivePath).map((p) => p.text),
  ].join(" "),
);
export function searchProjects(query: string) {
  const terms = normalize(query).split(" ").filter(Boolean);
  const matches = (text: string) => terms.every((word) => (" " + text).includes(" " + word));
  const results = records.filter((p) => matches(p.text)).map((p) => p.story);
  return {
    active: terms.length > 0,
    results,
    showHive: matches(hive),
    groups: projectGroups.filter((g) => results.some((p) => p.group === g)),
    matchedPhotos: photos.filter((p) => matches(p.text)).map((p) => p.photo),
  };
}
