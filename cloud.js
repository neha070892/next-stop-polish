/* Optional Google sign-in, so progress follows the learner to other devices. It uses Firebase (Authentication and Firestore).
   With CLOUD_CONFIG set to null, the site shows no sign-in and never contacts Firebase.
   These values identify the project and are public by design; the rules in firestore.rules protect the data.
   Never put a private key or a service account file in this repository. */
window.CLOUD_CONFIG = null; // {apiKey: '', authDomain: '', projectId: '', appId: ''}

window.openCloud = async () => {
  const from = 'https://www.gstatic.com/firebasejs/13.5.1/firebase-';
  const [{initializeApp}, A, F] = await Promise.all(['app', 'auth', 'firestore'].map(x => import(from + x + '.js')));
  const app = initializeApp(window.CLOUD_CONFIG), auth = A.getAuth(app), db = F.getFirestore(app);
  const google = new A.GoogleAuthProvider(); google.setCustomParameters({prompt: 'select_account'});
  const part = d => F.doc(db, 'users', auth.currentUser.uid, 'progress', d);
  return {
    onUser: f => A.onAuthStateChanged(auth, f),
    signIn: () => A.signInWithPopup(auth, google),
    signOut: () => A.signOut(auth),
    // One document per part of the progress. It is stored as text, because Firestore would otherwise index every field of every word.
    doc: d => { const ref = part(d); return {
      set: data => F.setDoc(ref, {json: JSON.stringify(data), at: F.serverTimestamp()}),
      onSnapshot: (f, bad) => F.onSnapshot(ref, {includeMetadataChanges: true}, s => f({exists: s.exists(), metadata: s.metadata, data: () => { try { return JSON.parse(s.data().json); } catch { return {}; } }}), bad)
    }; },
    // Firebase only deletes an account soon after a sign-in, so an older one is confirmed again first.
    remove: async parts => {
      const u = auth.currentUser;
      if (Date.now() - Date.parse(u.metadata.lastSignInTime) > 24e4) await A.reauthenticateWithPopup(u, google);
      await Promise.all(parts.map(d => F.deleteDoc(part(d))));
      await A.deleteUser(u);
    }
  };
};
