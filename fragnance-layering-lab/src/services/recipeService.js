import {
  addDoc,
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase";

function recipesCollection(userId) {
  return collection(db, "users", userId, "recipes");
}

export function saveRecipe(userId, recipe) {
  return addDoc(recipesCollection(userId), {
    ...recipe,
    createdAt: serverTimestamp(),
  });
}

export function subscribeToLatestRecipe(userId, onChange, onError) {
  const latest = query(
    recipesCollection(userId),
    orderBy("createdAt", "desc"),
    limit(1)
  );

  return onSnapshot(
    latest,
    (snapshot) => {
      const document = snapshot.docs[0];
      onChange(document ? document.data() : null);
    },
    onError
  );
}

export function subscribeToRecipes(userId, onChange, onError) {
  const newestFirst = query(
    recipesCollection(userId),
    orderBy("createdAt", "desc")
  );

  return onSnapshot(
    newestFirst,
    (snapshot) => {
      const recipes = snapshot.docs.map((document) => ({
        ...document.data(),
        id: document.id,
      }));

      onChange(recipes);
    },
    onError
  );
}