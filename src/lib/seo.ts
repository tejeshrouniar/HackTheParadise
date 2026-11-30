const origin = "https://www.hacktheparadise.com";

const pages: Record<string, { title: string; description: string }> = {
  entrance: { title: "Hack The Paradise | Interactive Coding Storybooks", description: "Explore a magical library, open interactive storybooks, and learn Python through coding adventures." },
  bookshelf: { title: "Storybook Library | Hack The Paradise", description: "Browse coding storybooks, choose an adventure, and discover interactive lessons and stories." },
  learn: { title: "Coding Adventure Map | Hack The Paradise", description: "Explore the coding adventure map and solve beginner-friendly programming quests." },
  community: { title: "Community | Hack The Paradise", description: "Share ideas and connect with other learners in the Hack The Paradise community." },
  settings: { title: "Settings | Hack The Paradise", description: "Manage your Hack The Paradise profile, preferences, and account." },
  "library/contact": { title: "Contact | Hack The Paradise", description: "Contact the Hack The Paradise team with a question, bug report, or story suggestion." },
  "library/credits": { title: "Credits | Hack The Paradise", description: "Meet the contributors and find project links for Hack The Paradise." },
};

export function metadataForRoute(route: string) {
  if (pages[route]) return pages[route];
  if (route.startsWith("book/")) return { title: "Open a Coding Storybook | Hack The Paradise", description: "Choose a storybook and learn programming through interactive chapters and coding challenges." };
  if (route.startsWith("book-story/")) return { title: "Read a Coding Adventure | Hack The Paradise", description: "Read an interactive coding story and follow each chapter through a magical world." };
  if (route.startsWith("book-level/") || route.startsWith("quest/")) return { title: "Coding Challenge | Hack The Paradise", description: "Practice programming with a guided coding challenge inside an interactive storybook." };
  if (route === "library/profile") return { title: "Player Profile | Hack The Paradise", description: "Manage your player profile and customize your adventurer." };
  if (route === "library/account") return { title: "Account & Sparks | Hack The Paradise", description: "Manage your account and view your Sparks balance." };
  if (route === "library/theme") return { title: "Preferences | Hack The Paradise", description: "Adjust sound and other preferences for your library." };
  if (route === "library/lore") return { title: "Story Lore | Hack The Paradise", description: "Explore the stories and coding adventures in the library." };
  return pages.entrance;
}

export function updatePageMetadata(route: string) {
  const page = metadataForRoute(route);
  document.title = page.title;
  let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (!description) { description = document.createElement("meta"); description.name = "description"; document.head.append(description); }
  description.content = page.description;
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonical) canonical.href = `${origin}/`;
  const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
  if (ogTitle) ogTitle.content = page.title;
  const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
  if (ogDescription) ogDescription.content = page.description;
}
