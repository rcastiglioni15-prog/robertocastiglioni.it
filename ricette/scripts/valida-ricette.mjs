import fs from "node:fs";
import path from "node:path";

const rootDir = path.resolve(path.dirname(process.argv[1]), "..");
const fileNames = ["ingredienti.json", "preparazioni.json", "abbinamenti.json"];
const dataDir = rootDir;
const errors = [];
const datasets = {};

function report(fileName, id, description) {
  const filePath = path.relative(rootDir, path.join(dataDir, fileName));
  errors.push(`${filePath} [${id}]: ${description}`);
}

for (const fileName of fileNames) {
  try {
    const contents = fs.readFileSync(path.join(dataDir, fileName), "utf8");
    const data = JSON.parse(contents);

    if (!Array.isArray(data)) {
      report(fileName, "—", "il contenuto deve essere un array");
      continue;
    }

    datasets[fileName] = data;
  } catch (error) {
    const description =
      error instanceof SyntaxError
        ? `JSON non valido: ${error.message}`
        : `impossibile leggere il file: ${error.message}`;
    report(fileName, "—", description);
  }
}

for (const fileName of fileNames) {
  const records = datasets[fileName];
  if (!records) continue;

  const seenIds = new Set();
  for (const record of records) {
    const id =
      record && typeof record.id === "string" && record.id.length > 0
        ? record.id
        : "—";

    if (id === "—") {
      report(fileName, id, "id mancante o non valido");
      continue;
    }

    if (seenIds.has(id)) {
      report(fileName, id, "id duplicato");
    } else {
      seenIds.add(id);
    }
  }
}

const ingredients = datasets["ingredienti.json"] ?? [];
const preparations = datasets["preparazioni.json"] ?? [];
const ingredientById = new Map(
  ingredients
    .filter((ingredient) => typeof ingredient?.id === "string")
    .map((ingredient) => [ingredient.id, ingredient]),
);
const ingredientIds = new Set(ingredientById.keys());
const preparationIds = new Set(
  preparations
    .filter((preparation) => typeof preparation?.id === "string")
    .map((preparation) => preparation.id),
);
const allowedIngredientUnits = new Set(["g", "ml", "pz"]);
const allowedServingUnits = new Set(["porzioni", "g", "pz"]);

for (const preparation of preparations) {
  const id = preparation?.id ?? "—";

  if (
    typeof preparation?.porzioni !== "number" ||
    !Number.isFinite(preparation.porzioni) ||
    preparation.porzioni <= 0
  ) {
    report("preparazioni.json", id, "porzioni deve essere un numero maggiore di zero");
  }

  if (
    !Array.isArray(preparation?.procedura) ||
    preparation.procedura.length === 0 ||
    preparation.procedura.some(
      (step) => typeof step !== "string" || step.trim().length === 0,
    )
  ) {
    report("preparazioni.json", id, "procedura deve contenere almeno un passaggio non vuoto");
  }

  for (const storageType of ["frigo", "freezer"]) {
    const storage = preparation?.conservazione?.[storageType];
    if (!storage || typeof storage !== "object" || Array.isArray(storage)) {
      report("preparazioni.json", id, `conservazione.${storageType} mancante o non valido`);
    }
  }

  if (!Array.isArray(preparation?.ingredienti)) {
    report("preparazioni.json", id, "ingredienti deve essere un array");
    continue;
  }

  for (const ingredientUse of preparation.ingredienti) {
    const ingredientId = ingredientUse?.id ?? "—";
    if (!ingredientIds.has(ingredientId)) {
      report("preparazioni.json", id, `ingrediente "${ingredientId}" non presente in ingredienti.json`);
      continue;
    }

    const declaredUnit = ingredientById.get(ingredientId)?.unita;
    if (
      !allowedIngredientUnits.has(ingredientUse?.unita) ||
      ingredientUse.unita !== declaredUnit
    ) {
      report(
        "preparazioni.json",
        id,
        `unità "${ingredientUse?.unita ?? "—"}" per l'ingrediente "${ingredientId}" diversa da quella dichiarata ("${declaredUnit ?? "—"}")`,
      );
    }
  }
}

for (const pairing of datasets["abbinamenti.json"] ?? []) {
  const id = pairing?.id ?? "—";
  if (!Array.isArray(pairing?.componenti)) {
    report("abbinamenti.json", id, "componenti deve essere un array");
    continue;
  }

  for (const component of pairing.componenti) {
    const reference = component?.ref ?? "—";
    if (!preparationIds.has(reference) && !ingredientIds.has(reference)) {
      report("abbinamenti.json", id, `riferimento "${reference}" non presente in preparazioni.json o ingredienti.json`);
    }

    const serving = component?.porzione;
    if (
      typeof serving?.valore !== "number" ||
      !Number.isFinite(serving.valore) ||
      !allowedServingUnits.has(serving.unita)
    ) {
      report(
        "abbinamenti.json",
        id,
        `porzione del componente "${reference}" non valida: valore deve essere numerico e unita tra porzioni, g, pz`,
      );
    }
  }
}

if (errors.length > 0) {
  console.error(errors.map((error) => `- ${error}`).join("\n"));
  process.exitCode = 1;
} else {
  console.log("OK");
}
