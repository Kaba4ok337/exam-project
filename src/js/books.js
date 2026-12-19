import { signOut, onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "./firebase-config.js";

const main = document.querySelector("main");
document.querySelector("button").onclick = () => signOut(auth);

onAuthStateChanged(auth, async (user) => {
  main.hidden = true;
  if (!user) return location.replace("./index.html");
  try {
    const profile = await getDoc(doc(db, "users", user.uid));
    if (profile.data()?.role === "admin" && auth.currentUser === user) {
      main.hidden = false;
      return;
    }
  } catch {
    alert("Не удалось проверить права доступа");
  }
  await signOut(auth);
});
