import sharp from "sharp";
import { fileURLToPath } from "node:url";

const background = new URL("../src/assets/library/library-room-large.webp", import.meta.url);
const output = new URL("../public/og-image.webp", import.meta.url);
const lanternwood = new URL("../src/assets/realms/lanternwood.png", import.meta.url);
const lanternwoodWebp = new URL("../src/assets/realms/lanternwood.webp", import.meta.url);
const overlay = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="shade" x2="0" y2="1"><stop stop-color="#100f17" stop-opacity=".08"/><stop offset="1" stop-color="#100f17" stop-opacity=".92"/></linearGradient></defs><rect width="1200" height="630" fill="url(#shade)"/><text x="70" y="475" fill="#fff2d8" font-family="Georgia,serif" font-size="66" font-weight="bold">Hack The Paradise</text><text x="74" y="535" fill="#f3d58d" font-family="Arial,sans-serif" font-size="28">Open a book. Discover a world. Learn to code.</text></svg>`);

await sharp(fileURLToPath(background)).resize(1200, 630, { fit: "cover", position: "attention" }).composite([{ input: overlay }]).webp({ quality: 84 }).toFile(fileURLToPath(output));
await sharp(fileURLToPath(lanternwood)).webp({ quality: 82 }).toFile(fileURLToPath(lanternwoodWebp));
