# Storicode

Storicode is a browser based coding adventure. Learners create an avatar, walk through four connected regions, and solve twelve coding quests. Their instructions change the game world; completed quests advance the story of the player and Cinder, a young copper dragon.

## What is in the app

- **Home:** a keyboard and pointer controlled trail through four regions, with three sequential quests per region.
- **Storybook:** Cinder’s four-chapter campaign remains the main journey. Two optional six-chapter volumes, *The Hidden Relics* and *The Last Ward*, add an original wizard-school mystery with independent progress, page-like reading layouts, distinct backgrounds, and original synthesized scores. Book II opens after Book I; neither changes Cinder’s quest progress.
- **Coding quests:** a bounded Python inspired teaching language, step by step world feedback, hints, solutions, and completion scenes.
- **Accounts and progress:** Supabase Auth supports email and Google sign in. Guest progress remains on the device; signed in progress syncs to the account.
- **Sparks:** the database keeps balances, unlocks, redemption history, and admin test access. Test/promotion codes are supported. No real money checkout or referral payout is active.
- **Tools:** optional Openverse music search, included synthesized soundscapes, a focus timer, notes, and code references.

## Run locally

Requirements: Node.js 22.18 or newer and npm.

```powershell
npm ci
Copy-Item .env.example .env.local
# Add the Supabase project URL and publishable key to .env.local.
npm run dev
```

Vite starts at `http://localhost:3000` by default. If that port is occupied, use the URL printed in the terminal. The app can render as a guest without Supabase credentials; account, cloud sync, and Sparks require a configured project.

## Verify changes

```bash
npm test
npm run build
```

`npm test` runs the compiler, progression, sprite, content, and disposable PostgreSQL/RLS checks. It does not contact production. The build runs TypeScript and creates the deployable `dist/` folder.

## Configure Supabase

<<<<<<< Updated upstream
Copy only the project URL and **publishable** key into `.env.local`:
=======
- Compiler checks.
- Progression tests.
- Sprite tests.
- Content validation.
- Disposable PostgreSQL/RLS checks.

These tests do not contact production.

### Production Build

`npm run build` runs TypeScript checks and generates the deployable `dist/` directory.

---

## 📖 Adding a Future Storybook

Hack The Paradise is designed to support additional coding storybooks.

Each new story should be registered as an independent entry in:

[`src/content/storyBooks.ts`](src/content/storyBooks.ts)

Provide every story with:

- A stable book ID.
- Its own visual theme.
- Background key.
- Soundtrack ID.
- Cover artwork.
- Chapter list.

A story should have one book of its own. Do not split a single story into multiple books simply to represent chapter groups.

### Important Source Files

| File | Responsibility |
|---|---|
| `src/content/storyBooks.ts` | Storybook catalog |
| `StoryPage.tsx` | Bookshelf and story-reader views |
| `BookHubPage.tsx` | Shared book landing page |
| `src/features/learning/bookWalkPresets.ts` | Adventure map configurations |
| `WorldMap.tsx` | Book-specific completion IDs and level routing |
| `WalkableBookMap.tsx` | Movement, navigation, progression and fog |
| `CodingEditorPanel` | Shared coding editor interface |
| `src/styles/storybooks.css` | Storybook themes and scene styling |
| `src/services/music.ts` | Synthesized soundtrack registration |

### Adding a New Adventure Map

Add the book's walk-map preset to:

`src/features/learning/bookWalkPresets.ts`

Group stable level IDs into visual regions and configure:

- Background.
- Optional ground artwork.
- Chapter label.
- Region title.
- Stop artwork.

`WalkableBookMap.tsx` handles shared movement, keyboard, touch and pointer controls, sequential gates, fog, progress display, and the accessible level directory.

Keep progression sequential and let completed groups reveal the route ahead.

Do not introduce another Home page, top-level map link, or duplicate level launcher.

### Adding a New Coding Book

For a new coding storybook:

1. Add original chapter content and sandbox tests to its content module.
2. Create a numbered Supabase migration for the story and chapter records.
3. Add protected Spark hint and solution content.
4. Assign a unique story ID and stable chapter slugs.
5. Connect the book's safe interpreter and themed live scenes to the shared `CodingEditorPanel`.
6. Configure the theme and scene backgrounds in `src/styles/storybooks.css`.
7. Select an existing soundtrack or register a new synthesized track in `src/services/music.ts`.

Each book can number lessons from 1 because `sparkLessonId` is paired with the story ID in the database.

Never reuse chapter slugs or reset progress in an already-applied migration.

### Progression & Architecture Notes

- Book selection is shared across routes through `AppShell`.
- Book selection persists on the device and controls the application-wide theme.
- Cinder is the tutorial example, with four regions defined through `journey.json`.
- Harry Potter is the coding-book example, with twelve stable chapter slugs defined through `codeCampaign.ts`.
- The earlier `JourneyTrail.tsx` and `WizardingWalk.tsx` components are legacy implementations, not active map routes.
- The page-turn effect uses native CSS and plays the full 3D turn.
- The supplied Windows page-turn utility is not a runtime dependency.

---

## 🎬 Story Videos & Media

Optional video metadata can be registered in:

`src/content/bookMedia.ts`

Each entry is keyed by book ID and stable chapter ID.

Supported metadata includes:

- HTTPS, root-relative, or bundled `media/` video source.
- Optional poster image.
- Optional duration.
- Subtitle tracks with source, language, and label.

Harry Potter's coding levels show the executed steps and a final effect before playing the matching film. The Story Reader can replay unlocked films.

### Video Availability

- Chapter videos unlock when the corresponding coding chapter is completed and a video is configured.
- Movie playback requires every chapter to be completed and every required clip to be available.
- Playback uses a single native video element and advances sequentially.
- Playback position is device-local and account-scoped.
- Completion continues to use the existing progress system.

The twelve chapter films and continuous movie are bundled in `public/media/harry-potter/`.

When all clip durations are supplied in seconds, the movie player supports a single seek bar across chapters.

Use `media/` paths for bundled video so the build can serve the same files on the custom domain and GitHub Pages subpaths. External media and WebVTT hosts must use HTTPS and allow the application origin through CORS when required.

Public media URLs are not DRM-protected or server-protected entitlements.

---

## 🏛️ Library Foyer & Collection Shelves

The initial route `#/entrance` displays the library room.

Select the bookcase to open `#/bookshelf`, which presents:

1. Your Shelf.
2. Storybooks.
3. Community.

Add volumes to the catalog in:

`src/content/library.ts`

Optional artwork can be placed in:

`src/assets/library/cover-<book-id>.webp`

The Storybooks row automatically picks up new entries from the story catalog.

Older collection URLs open the unified bookshelf, while `#/story` and `#/home` open the library room.

### Library Artwork

The wall, bookcase, covers and bookmark use the supplied artwork.

Regenerate artwork crops using:

```bash
node scripts/build-library-art.mjs
```

See the artwork and font documentation:

[`docs/asset-licenses/library-spritesheet.md`](docs/asset-licenses/library-spritesheet.md)

---

## 📂 Project Documentation

Explore the following documents for additional technical information.

| Document | Description |
|---|---|
| [Codebase Guide](docs/CODEBASE_GUIDE.md) | Route flow, source-of-truth files, module ownership and data boundaries |
| [Feature Map](src/features/README.md) | Responsibilities of individual feature folders |
| [Migration Guide](docs/MIGRATIONS.md) | Database migration order, dependencies and hosted-project repairs |
| [Accessibility Notes](docs/ACCESSIBILITY.md) | Keyboard navigation, motion, focus and known validation gaps |
| [SEO and Analytics Setup](docs/SEO_SETUP.md) | Crawl files, metadata, Google configuration and static-hosting limits |
| [Story Authoring](docs/STORY_WRITER.md) | Story catalog, chapter progression, themes, backgrounds and narration sources |
| [Validation Record](docs/VALIDATION.md) | Tests performed and outstanding hosted/browser verification |
| [Asset Licenses](docs/asset-licenses/) | Licensing information for included third-party artwork |

---

## 🚢 Deployment

The site is being moved to the Cloudflare Pages Free plan. The direct-upload project is `hacktheparadise`, with `dist` as its output directory. See [custom-domain and deployment notes](docs/CUSTOM_DOMAIN.md) for the current DNS cutover state.

The existing GitHub Pages workflow remains available during the DNS cutover:

`.github/workflows/deploy.yml`

The workflow runs tests, builds the static site, and prepares it for GitHub Pages deployment.

A successful local build does not automatically publish the application.

Publishing requires either:

- A push to the configured deployment branch.
- A manual GitHub Actions workflow run.

Ensure that deployment environment variables and GitHub Pages settings are configured correctly.

---

## 🤝 Contributing

Hack The Paradise is a collaborative project, and contributions are welcome!

Whether you're a developer, designer, educator, storyteller, or someone passionate about making programming education more engaging, there are many ways to contribute.

### How to Contribute

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Run the test suite and production build.
5. Commit your changes with a meaningful message.
6. Submit a Pull Request describing your contribution.

```bash
git checkout -b feature/your-feature-name
git add .
git commit -m "feat: add your feature"
git push origin feature/your-feature-name
```

Please ensure that your contributions:

- Follow the existing project architecture.
- Preserve independent storybook progression.
- Include appropriate tests where applicable.
- Respect keyboard access, focus, labels, and readable animation timing.
- Use properly licensed assets.
- Never expose secret keys or sensitive credentials.

---


## 👥 Meet the Contributors

Hack The Paradise is built through collaboration, creativity, and a shared passion for making programming education engaging and accessible.

<p align="center">
  <a href="https://github.com/tejeshrouniar">
    <img src="https://avatars.githubusercontent.com/u/263394438?v=4" width="100" height="100" alt="Tejesh Rouniar"/>
  </a>
  <br/>
  <strong><a href="https://github.com/tejeshrouniar">Tejesh Rouniar</a></strong>
  <br/>
  <sub>@tejeshrouniar</sub>
</p>

<p align="center">
  <a href="https://github.com/pratyusha230607-afk">
    <img src="https://avatars.githubusercontent.com/u/341763350?v=4" width="100" height="100" alt="Pratyusha Purohit"/>
  </a>
  <br/>
  <strong><a href="https://github.com/pratyusha230607-afk">Pratyusha Purohit</a></strong>
  <br/>
  <sub>@pratyusha230607-afk</sub>
</p>

<p align="center">
  <a href="https://github.com/aloksingh2007k">
    <img src="https://avatars.githubusercontent.com/u/244542450?v=4" width="100" height="100" alt="Alok Singh"/>
  </a>
  <br/>
  <strong><a href="https://github.com/aloksingh2007k">Alok Singh</a></strong>
  <br/>
  <sub>@aloksingh2007k</sub>
</p>

<p align="center">
  <a href="https://github.com/amarcrj">
    <img src="https://github.com/amarcrj.png" width="100" height="100" alt="Amar Sinha"/>
  </a>
  <br/>
  <strong><a href="https://github.com/amarcrj">Amar Sinha</a></strong>
  <br/>
  <sub>@amarcrj</sub>
</p>

<p align="center">
  <a href="https://github.com/sakshamdoye-09">
    <img src="https://avatars.githubusercontent.com/sakshamdoye-09?v=4" width="100" height="100" alt="Saksham Doye"/>
  </a>
  <br/>
  <strong><a href="https://github.com/sakshamdoye-09">Saksham Doye</a></strong>
  <br/>
  <sub>@sakshamdoye-09</sub>
</p>

<p align="center">
  <a href="https://github.com/tejeshrouniar/HackTheParadise/graphs/contributors">
    <strong>View all contributors →</strong>
  </a>
</p>

*Every adventure is built through collaboration, creativity, and a shared passion for learning.*

---

## 📜 Credits & Acknowledgements

We acknowledge the creators of third-party artwork, fonts, libraries, and other resources used in this project.

Please refer to [`docs/asset-licenses/`](docs/asset-licenses/) for detailed licensing information.

The project also supports optional social and community links at build time.

Configure the following environment variables with HTTPS profile URLs:
>>>>>>> Stashed changes

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

Never place a Supabase secret or `service_role` key in the browser app. Apply schema migrations in filename order and configure Google OAuth using [the Supabase setup guide](SUPABASE_SETUP.md). Migration 009 repairs the Spark wallet tables when migration 008 exists but the earlier wallet foundation is missing; it is safe after 008 and preserves existing rows.

The optional storybook volumes need migration `202611090010_ink_and_ember_storybooks.sql` for signed-in progress sync. Until it is applied, the books save locally in the browser.

## Where to look

- [Codebase guide](docs/CODEBASE_GUIDE.md) — route flow, source-of-truth files, module ownership, and data boundaries.
- [Feature map](src/features/README.md) — what each feature folder owns.
- [Migration guide](docs/MIGRATIONS.md) — migration order, dependencies, and the current hosted-project repair.
- [Accessibility notes](docs/ACCESSIBILITY.md) — keyboard, motion, focus, and known validation gaps.
- [Story authoring](docs/STORY_WRITER.md) — current chapter and narration sources.
- [Validation record](docs/VALIDATION.md) — what was actually run and what still needs hosted/browser verification.
- [Asset licenses](docs/asset-licenses/) — license notes for included third-party artwork.

The `.github/workflows/deploy.yml` workflow runs tests and builds the static site for GitHub Pages. A successful local build does not publish the app; publishing requires a push to the configured branch or a manual workflow run.
