import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase";

function wardrobeCollection(userId) {
  return collection(db, "users", userId, "wardrobe");
}

export function subscribeToWardrobe(userId, onChange, onError) {
  return onSnapshot(
    wardrobeCollection(userId),
    (snapshot) => {
      const entries = snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
      }));

      onChange(entries);
    },
    onError
  );
}

export function addWardrobeEntry(userId, entry) {
  return addDoc(wardrobeCollection(userId), entry);
}

export function updateWardrobeEntry(userId, entryId, changes) {
  const reference = doc(wardrobeCollection(userId), entryId);
  return updateDoc(reference, changes);
}

export function deleteWardrobeEntry(userId, entryId) {
  const reference = doc(wardrobeCollection(userId), entryId);
  return deleteDoc(reference);
}