import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDirectory = "/output";
const artifactName = "entry.txt";

const excuse = "because PAYMENTS_MODE=mock has been hiding in my .zshrc since the March outage; production met real money at 10:42, and our CFO watched the duplicate refund succeed.";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, artifactName), excuse, "utf8");
