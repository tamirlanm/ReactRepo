const { initializeApp } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");
const { buildCatalog } = require("../data/buildCatalog");
const fragrances = buildCatalog();

async function seedCatalog() {
  if (process.env.FIRESTORE_EMULATOR_HOST !== "127.0.0.1:8080") {
    throw new Error("Start the Firestore emulator and set FIRESTORE_EMULATOR_HOST.");
  }

  initializeApp({ projectId: "demo-fragrance-lab" });

  const db = getFirestore();
  const batch = db.batch();

  for (const fragrance of fragrances) {
    const { id, ...data } = fragrance;
    const reference = db.collection("fragrances").doc(id);
    batch.set(reference, data);
  }

  await batch.commit();
  console.log(`Saved ${fragrances.length} fragrances.`);
}

seedCatalog().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});