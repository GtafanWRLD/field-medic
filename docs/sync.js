// Sign-in and progress sync (Firebase Auth + Firestore).
// Without an account everything still works and stays in this browser.
// Signed in, progress is merged entry by entry with the copy in the account, so two devices never wipe each other.
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, updateProfile, signOut, connectAuthEmulator } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore, doc, runTransaction, serverTimestamp, connectFirestoreEmulator } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore-lite.js";

const CONFIG = {"apiKey":"AIzaSyCiJXxsdagA-m27nP88YsOpwLEF2kBDgAA","authDomain":"field-medic-b913f.firebaseapp.com","projectId":"field-medic-b913f","appId":"1:884054742884:web:10a8263e6adca4e5584c71","messagingSenderId":"884054742884"};
const FM = window.FieldMedic;
if (CONFIG && FM) start();

function start() {
  const { store, merge, canon, esc, ico, toast, PREFIX } = FM;
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const OWNER = PREFIX + ":owner", SEEN = PREFIX + ":welcomed";
  const app = initializeApp(CONFIG), auth = getAuth(app), db = getFirestore(app);
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && /[?&]emu\b/.test(location.search)) { // local tests against the Firebase emulators
    connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true }); connectFirestoreEmulator(db, "127.0.0.1", 8080);
  }
  const google = new GoogleAuthProvider(); google.setCustomParameters({ prompt: "select_account" });
  const LOCAL = new Set(["last"]); // where you were is not worth a save on its own
  const EMPTY = () => ({ data: {}, t: {} });
  const hasProgress = d => Object.keys(d.data).some(k => !LOCAL.has(k));

  /* ---------- syncing ---------- */
  let user = null, ready = false, ref = null, timer = null, firstDirty = 0, running = null, again = false, lastSync = 0, backoff = 0, status = "off";
  function soon(ms) { // wait for a quiet moment, but never more than 30 s
    const now = Date.now(); if (!firstDirty) firstDirty = now;
    clearTimeout(timer); timer = setTimeout(() => { timer = null; sync(); }, Math.max(0, Math.min(ms, firstDirty + 30000 - now)));
  }
  function sync() {
    if (!user) return Promise.resolve();
    if (running) { again = true; return running; }
    clearTimeout(timer); timer = null; firstDirty = 0; again = false;
    const me = user.uid, here = ref;
    running = (async () => {
      setStatus("saving");
      try {
        let saved = null;
        await runTransaction(db, async tx => {
          const snap = await tx.get(here);
          const remote = snap.exists() ? JSON.parse(snap.data().json) : EMPTY();
          const merged = merge(store.dump(), remote);
          if (!snap.exists() || canon(merged) !== canon(remote)) tx.set(here, { v: 1, json: JSON.stringify(merged), updated: serverTimestamp() });
          saved = merged;
        });
        if (!user || user.uid !== me) return;
        const now = store.dump(), fin = merge(now, saved), changed = canon(fin) !== canon(now);
        if (changed) store.replace(fin);
        if (canon(fin) !== canon(saved)) again = true; // something changed while it was saving
        lastSync = Date.now(); backoff = 0; setStatus("saved");
        if (changed) FM.redraw();
      } catch (e) {
        console.warn("Field Medic sync:", e);
        again = false; backoff = Math.min(backoff ? backoff * 2 : 15000, 300000);
        setStatus(navigator.onLine === false || e.code === "unavailable" ? "offline" : "error");
        if (user) soon(backoff);
      } finally {
        running = null;
        if (again && user) soon(1500);
      }
    })();
    return running;
  }
  store.onSet(k => { if (!user || LOCAL.has(k)) return; setStatus("pending"); soon(5000); });
  document.addEventListener("visibilitychange", () => {
    if (!user) return;
    if (document.visibilityState === "hidden") { if (firstDirty) sync(); }
    else if (Date.now() - lastSync > 15000) sync();
  });
  window.addEventListener("online", () => { if (user) sync(); });

  /* ---------- who is signed in ---------- */
  let welcome = false, firstState = true;
  onAuthStateChanged(auth, async u => {
    ready = true;
    const isFirst = firstState; firstState = false;
    if (!u) { user = null; ref = null; setStatus("off"); paint(); if (isFirst) greet(); return; }
    let owner = null; try { owner = localStorage.getItem(OWNER); } catch (e) {}
    const fresh = welcome; welcome = false;
    if (owner && owner !== u.uid) store.replace(EMPTY()); // another person's progress never mixes in
    const brought = owner !== u.uid && hasProgress(store.dump());
    try { localStorage.setItem(OWNER, u.uid); } catch (e) {}
    user = u; ref = doc(db, "progress", u.uid);
    paint();
    await sync();
    if (fresh && user) toast(status !== "saved" ? "Signed in, but saving didn't work yet. It keeps trying." : brought ? "Signed in. This device's progress is now in your account." : "Signed in. Your progress saves to your account.");
  });
  const name = () => (user && (user.displayName || (user.email || "").split("@")[0])) || "you";
  const initial = () => esc((name().trim()[0] || "?").toUpperCase());

  const STATUS = { off: "", pending: "Saving…", saving: "Saving…", saved: "Saved to your account", offline: "Offline. It saves when you're back.", error: "Couldn't save yet. Trying again." };
  function setStatus(s) { status = s; $$(".acct-st").forEach(el => { el.textContent = STATUS[s]; }); const b = $("#acct-btn"); if (b) b.dataset.s = s; }
  function paint() {
    if (!ready) return;
    $("#acct-slot").innerHTML = user ? `<button class="acct-btn in" type="button" id="acct-btn" data-acct data-s="${status}" aria-label="Your account"><b>${initial()}</b></button>` : `<button class="acct-btn" type="button" id="acct-btn" data-acct>${ico("user")}<span>Sign in</span></button>`;
    $$(".acct-lede").forEach(el => { el.innerHTML = user ? `Signed in as <b>${esc(name())}</b>. Your progress follows you to every device.` : `Your progress saves in this browser. <button class="linkbtn" type="button" data-acct>Sign in</button> to have it on all your devices.`; });
  }
  window.addEventListener("hashchange", () => setTimeout(paint, 0));
  document.addEventListener("click", e => { if (e.target.closest("[data-acct]")) open(); });

  /* ---------- the sign-in window ---------- */
  const dlg = document.createElement("dialog");
  dlg.className = "acct"; dlg.setAttribute("aria-labelledby", "acct-title");
  dlg.innerHTML = `<div class="acct-in"><button class="icon-btn acct-x" type="button" aria-label="Close">${ico("x")}</button><div id="acct-body"></div></div>`;
  document.body.append(dlg);
  $(".acct-x", dlg).onclick = () => dlg.close();
  let downOn = null; // selecting text and letting go outside the window must not close it
  dlg.addEventListener("pointerdown", e => { downOn = e.target; });
  dlg.addEventListener("click", e => { if (e.target === dlg && downOn === dlg) dlg.close(); });
  const G = `<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`;
  let view = "signin", lastFocus = null, outArmed = false;

  function greet() { // the first visit opens this window once
    let seen = true; try { seen = localStorage.getItem(SEEN) === "1"; localStorage.setItem(SEEN, "1"); } catch (e) {}
    if (!seen) setTimeout(() => { if (!user && !$("dialog[open]")) open("hello"); }, 600);
  }
  function open(v) {
    view = v || (user ? "account" : /account|hello/.test(view) ? "signin" : view);
    lastFocus = document.activeElement; outArmed = false; render();
    if (!dlg.open) dlg.showModal();
    front();
  }
  function front() { // on a phone, don't let the keyboard cover the window
    dlg.scrollTop = 0; const f = $("input", dlg); if (f && !matchMedia("(pointer: coarse)").matches) f.focus(); else $("h2", dlg).focus();
  }
  dlg.addEventListener("close", () => { if (lastFocus && lastFocus.isConnected) lastFocus.focus({ preventScroll: true }); });

  function render() {
    const b = $("#acct-body", dlg);
    if (view === "account" && user) {
      b.innerHTML = `<h2 id="acct-title" tabindex="-1">${esc(name())}</h2><p class="dim">${esc(user.email || "")}</p>
        <p class="acct-status acct-st">${STATUS[status]}</p>
        <p>On another phone or computer, sign in the same way and carry on where you stopped.</p>
        <div class="row"><button class="btn" type="button" id="acct-sync">Save now</button><button class="btn" type="button" id="acct-out">Sign out</button></div>
        <p class="acct-err" role="alert" id="acct-err"></p><p class="fine">Signing out clears your progress from this browser. It stays in your account.</p>`;
      $("#acct-sync", dlg).onclick = async e => { e.target.disabled = true; await sync(); e.target.disabled = false; };
      $("#acct-out", dlg).onclick = out; return;
    }
    if (view === "hello") { // the first visit: one choice, no form yet
      b.innerHTML = `<h2 id="acct-title" tabindex="-1">Save your progress?</h2><p>With a free account, your scores and answers are on your phone and your laptop.</p>
        <button class="btn gbtn wide" type="button" id="acct-google">${G}Continue with Google</button>
        <button class="btn wide" type="button" data-v="signup">Use email</button><button class="btn wide" type="button" id="acct-later">Not now</button>
        <p class="acct-err" role="alert" id="acct-err"></p><p class="fine">Everything works without an account too. Your progress then stays in this browser. You can sign in later at the top of the page.</p>`;
      $("#acct-google", dlg).onclick = withGoogle; $("#acct-later", dlg).onclick = () => dlg.close(); $("[data-v]", b).onclick = () => { view = "signup"; render(); front(); }; return;
    }
    if (view === "reset") {
      b.innerHTML = `<h2 id="acct-title" tabindex="-1">Forgot your password?</h2><p>Type the email you signed up with. You'll get a link to choose a new password.</p>
        <form id="acct-form" novalidate><label>Email<input id="acct-em" type="email" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false" required></label>
        <p class="acct-err" role="alert" id="acct-err"></p><button class="btn primary wide" type="submit">Send the link</button></form>
        <p class="alt"><button class="linkbtn" type="button" data-v="signin">Back to sign in</button></p>`;
    } else {
      const up = view === "signup";
      b.innerHTML = `<h2 id="acct-title" tabindex="-1">${up ? "Create your account" : "Sign in"}</h2>
        <p>${up ? "Progress already on this device moves into your account." : "Your scores, cards and answers follow you to your phone and laptop."}</p>
        <button class="btn gbtn wide" type="button" id="acct-google">${G}Continue with Google</button><div class="or"><span>or use email</span></div>
        <form id="acct-form" novalidate>${up ? `<label>Name (optional)<input id="acct-nm" autocomplete="given-name" maxlength="40"></label>` : ""}
          <label>Email<input id="acct-em" type="email" autocomplete="${up ? "email" : "username"}" inputmode="email" autocapitalize="off" spellcheck="false" required></label>
          <label>Password${up ? " (6 characters or more)" : ""}<span class="pw"><input id="acct-pw" type="password" autocomplete="${up ? "new-password" : "current-password"}" minlength="6" required><button class="icon-btn pw-eye" type="button" aria-label="Show password" aria-pressed="false">${ico("eye")}</button></span></label>
          <p class="acct-err" role="alert" id="acct-err"></p><button class="btn primary wide" type="submit">${up ? "Create account" : "Sign in"}</button></form>
        ${up ? "" : `<p class="alt"><button class="linkbtn" type="button" data-v="reset">Forgot password?</button></p>`}
        <p class="swap">${up ? "Already have an account?" : "New here?"}</p><button class="btn wide" type="button" data-v="${up ? "signin" : "signup"}">${up ? "Sign in" : "Create an account"}</button>`;
      $("#acct-google", dlg).onclick = withGoogle;
      $(".pw-eye", dlg).onclick = e => { const btn = e.currentTarget, pw = $("#acct-pw", dlg), show = pw.type === "password"; pw.type = show ? "text" : "password"; btn.setAttribute("aria-pressed", show); btn.setAttribute("aria-label", show ? "Hide password" : "Show password"); };
    }
    $$("[data-v]", b).forEach(x => x.onclick = () => { const em = $("#acct-em", dlg).value; view = x.dataset.v; render(); $("#acct-em", dlg).value = em; front(); });
    $("#acct-form", dlg).onsubmit = submit;
  }

  const say = (msg, ok) => { const el = $("#acct-err", dlg); if (el) { el.textContent = msg; el.classList.toggle("ok", !!ok); } };
  const busy = on => $$("button, input", dlg).forEach(x => { x.disabled = on; });
  const WHY = {
    "auth/invalid-email": "That email doesn't look right. Check it for typos.",
    "auth/missing-email": "Type your email first.",
    "auth/missing-password": "Type your password too.",
    "auth/invalid-credential": "The email or password is wrong. If you made the account with Google, use the Google button. No account yet? Create one below.",
    "auth/wrong-password": "The email or password is wrong.",
    "auth/user-not-found": "The email or password is wrong.",
    "auth/email-already-in-use": "There's already an account with this email. Sign in, or use \"Forgot password?\".",
    "auth/weak-password": "Use at least 6 characters for the password.",
    "auth/password-does-not-meet-requirements": "Use at least 6 characters for the password.",
    "auth/too-many-requests": "Too many tries in a row. Wait a few minutes, then try again.",
    "auth/network-request-failed": "No internet connection. Check it and try again.",
    "auth/popup-blocked": "Your browser blocked the Google window. Allow pop-ups for this site and try again.",
    "auth/unauthorized-domain": "Google sign-in isn't switched on for this web address yet.",
    "auth/operation-not-allowed": "This way of signing in isn't switched on yet.",
    "auth/web-storage-unsupported": "This browser blocks sign-in. Try outside private mode, or another browser.",
    "auth/operation-not-supported-in-this-environment": "This browser blocks sign-in. Open the site in Chrome, Brave or Safari."
  };
  const why = e => { const c = (e && e.code) || ""; return WHY[c] || "Something went wrong. Try again in a moment." + (c ? ` (${c.replace("auth/", "")})` : ""); };
  async function withGoogle() {
    say(""); welcome = true;
    try { await signInWithPopup(auth, google); dlg.close(); }
    catch (e) {
      welcome = false;
      if (/popup-closed-by-user|cancelled-popup-request|user-cancelled/.test(e.code || "")) return;
      say(why(e) + (/instagram|fban|fbav|line\/|tiktok|snapchat/i.test(navigator.userAgent) ? " Google sign-in doesn't work inside this app. Open the site in your browser." : ""));
    }
  }
  async function submit(e) {
    e.preventDefault();
    const em = $("#acct-em", dlg).value.trim(), pw = $("#acct-pw", dlg) ? $("#acct-pw", dlg).value : "", nm = $("#acct-nm", dlg) ? $("#acct-nm", dlg).value.trim() : "";
    if (!em) return say(WHY["auth/missing-email"]), $("#acct-em", dlg).focus();
    if (view !== "reset" && !pw) return say(WHY["auth/missing-password"]), $("#acct-pw", dlg).focus();
    if (view === "signup" && pw.length < 6) return say(WHY["auth/weak-password"]), $("#acct-pw", dlg).focus();
    say(""); busy(true);
    try {
      if (view === "reset") { await sendPasswordResetEmail(auth, em); say("Sent. If there's an account for that email, the link is on its way. Check spam too.", true); }
      else if (view === "signup") { welcome = true; const cred = await createUserWithEmailAndPassword(auth, em, pw); if (nm) { await updateProfile(cred.user, { displayName: nm }); paint(); } dlg.close(); }
      else { welcome = true; await signInWithEmailAndPassword(auth, em, pw); dlg.close(); }
    } catch (err) { welcome = false; say(why(err)); }
    finally { busy(false); }
  }
  async function out() {
    const btn = $("#acct-out", dlg);
    if (!outArmed) {
      btn.disabled = true; btn.textContent = "Saving first…";
      await Promise.race([sync(), new Promise(r => setTimeout(r, 8000))]);
      btn.disabled = false;
      if (status !== "saved") { outArmed = true; btn.textContent = "Sign out anyway"; say("The last few changes aren't in your account yet. Signing out now loses them."); return; }
    }
    clearTimeout(timer); timer = null; firstDirty = 0;
    store.replace(EMPTY());
    try { localStorage.removeItem(OWNER); } catch (e) {}
    await signOut(auth);
    dlg.close(); FM.reload(); toast("Signed out. Your progress is safe in your account.");
  }
}
