(() => {
  "use strict";

  const SUPABASE_URL = "https://sohfriyfjsnlgrvrzguc.supabase.co";
  const SUPABASE_KEY = "sb_publishable_RKOTiIbm0ARZsYzEAdXBdw_SYxlsNg3";
  const LANG_STORAGE_KEY = "vitalingo_delete_lang";

  const TRIVIAL_PASSWORDS = new Set([
    "123456", "1234567", "12345678", "123456789", "1234567890",
    "87654321", "987654321", "11111111", "00000000", "654321",
    "password", "password1", "password123", "qwerty", "qwerty123",
    "azerty", "azerty123", "abc123", "abc12345", "123123123", "admin123"
  ]);

  const TRANSLATIONS = {
    ar: {
      dir: "rtl",
      docTitleDelete: "طلب حذف الحساب والبيانات — Vitalingo Biz 360",
      pageTitleDelete: "طلب حذف الحساب والبيانات — Vitalingo Biz 360",
      pageIntroDelete: "وفقاً لسياسة Google Play، يمكنك حذف حسابك وبياناتك نهائياً من داخل التطبيق (الملف الشخصي > حذف الحساب) أو مباشرة عبر هذه الصفحة بتسجيل الدخول لتأكيد ملكية الحساب.",
      notice: "تنبيه مهم: تأكيد الحذف يؤدي إلى إزالة حسابك من نظام المصادقة، وملفك الشخصي، ونقاط XP، ولوحة المتصدرين، والأجهزة المرتبطة نهائياً. أما بلاغات المحتوى (post_reports) فتُزال منها بيانات الهوية (المعرّف والبريد) ويُحتفظ بنص البلاغ فقط لأغراض السلامة والإشراف.",
      identifierLabel: "البريد الإلكتروني أو اسم المستخدم",
      identifierPlaceholder: "name@example.com",
      passwordLabel: "كلمة السر",
      confirmText: "أؤكد أنني أرغب في حذف حسابي نهائياً وأفهم أنه لا يمكن التراجع عن هذا الإجراء.",
      submitBtn: "تأكيد وحذف الحساب نهائياً",
      googleTitle: "حسابات Google (بدون كلمة سر)",
      googleDesc: "إذا أنشأت حسابك عبر تسجيل الدخول بـ Google دون تعيين كلمة سر، يُرجى استخدام خيار الحذف المباشر من داخل التطبيق: الملف الشخصي > حذف الحساب.",
      errMissingFields: "يرجى إدخال البريد الإلكتروني أو اسم المستخدم وكلمة السر وتحديد مربع التأكيد.",
      statusWorking: "جارٍ التحقق من الحساب وتنفيذ الحذف...",
      errRateLimitLogin: "محاولات كثيرة جداً. يرجى الانتظار قليلاً ثم المحاولة مرة أخرى.",
      errInvalidCreds: "بيانات الدخول غير صحيحة أو أن البريد الإلكتروني غير مؤكد بعد.",
      statusDeleted: "تم حذف حسابك وجميع بياناتك المرتبطة نهائياً.",
      errProtected: "هذا الحساب محمي ولا يمكن حذفه آلياً.",
      errRateLimitDelete: "محاولات متكررة. يرجى الانتظار قليلاً قبل إعادة المحاولة.",
      errDeleteFailed: "تعذر إتمام الحذف حالياً. يرجى المحاولة لاحقاً.",
      errNetwork: "تعذر الاتصال بالخادم. تحقق من اتصال الإنترنت وحاول مجدداً.",

      docTitleRecovery: "إعادة تعيين كلمة المرور — Vitalingo Biz 360",
      pageTitleRecovery: "إعادة تعيين كلمة المرور",
      pageIntroRecovery: "أدخل كلمة مرور جديدة لحسابك ثم افتح تطبيق Vitalingo Biz 360 لتسجيل الدخول.",
      recoveryHint: "اختر كلمة مرور قوية من 8 إلى 72 حرفاً وتجمع بين الحروف والأرقام.",
      newPasswordLabel: "كلمة المرور الجديدة",
      confirmPasswordLabel: "تأكيد كلمة المرور الجديدة",
      recoverySubmitBtn: "حفظ كلمة المرور الجديدة",
      errPasswordMismatch: "كلمتا المرور غير متطابقتين.",
      errPasswordShort: "يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.",
      errPasswordLong: "يجب ألا تتجاوز كلمة المرور 72 حرفاً.",
      errPasswordWeak: "كلمة المرور ضعيفة: يجب أن تجمع بين الحروف والأرقام دون تكرار بسيط.",
      statusResetWorking: "جارٍ التحقق وتحديث كلمة المرور...",
      statusResetSuccess: "تم تحديث كلمة المرور بنجاح. يمكنك الآن العودة إلى التطبيق وتسجيل الدخول.",
      errSamePassword: "يجب أن تختلف كلمة المرور الجديدة عن كلمة المرور الحالية.",
      errRecoveryExpired: "انتهت صلاحية رابط الاستعادة أو تم استخدامه مسبقاً. اطلب رابطاً جديداً من التطبيق.",
      errRecoveryFailed: "تعذر تحديث كلمة المرور حالياً. اطلب رابطاً جديداً وحاول مرة أخرى.",

      docTitleSignup: "تأكيد البريد الإلكتروني — Vitalingo Biz 360",
      pageTitleSignup: "تأكيد البريد الإلكتروني",
      pageIntroSignup: "تفعيل حسابك في تطبيق Vitalingo Biz 360.",
      signupConfirmPrompt: "اضغط على الزر أدناه لإكمال تأكيد بريدك الإلكتروني.",
      signupConfirmBtn: "تأكيد البريد الإلكتروني",
      statusSignupWorking: "جارٍ تأكيد البريد الإلكتروني...",
      statusEmailConfirmed: "تم تأكيد بريدك الإلكتروني بنجاح. يمكنك الآن العودة إلى التطبيق والضغط على زر التحديث.",
      errSignupFailed: "تعذر تأكيد البريد الإلكتروني؛ قد يكون الرابط منتهي الصلاحية أو مُستخدم مسبقاً.",

      errAuthLinkInvalid: "الرابط غير صالح أو منتهي الصلاحية.",
      errEmbedded: "لأسباب أمنية، لا يمكن استخدام هذه الصفحة داخل إطار مدمج (iframe)."
    },
    fr: {
      dir: "ltr",
      docTitleDelete: "Suppression du compte et des données — Vitalingo Biz 360",
      pageTitleDelete: "Demande de suppression de compte — Vitalingo Biz 360",
      pageIntroDelete: "Conformément à la politique de Google Play, vous pouvez supprimer définitivement votre compte et vos données depuis l'application (Profil > Supprimer le compte) ou directement ici en vous connectant pour confirmer votre identité.",
      notice: "Avertissement important : la confirmation entraîne la suppression définitive de votre compte d'authentification, de votre profil, de vos points XP, du classement et de vos appareils liés. Les signalements de contenu (post_reports) sont anonymisés (identifiant et e-mail supprimés) ; seul le texte du signalement est conservé pour la modération et la sécurité.",
      identifierLabel: "Adresse e-mail ou nom d'utilisateur",
      identifierPlaceholder: "nom@exemple.com",
      passwordLabel: "Mot de passe",
      confirmText: "Je confirme vouloir supprimer définitivement mon compte et je comprends que cette action est irréversible.",
      submitBtn: "Confirmer et supprimer le compte définitivement",
      googleTitle: "Comptes Google (sans mot de passe)",
      googleDesc: "Si vous avez créé votre compte via Google Sign-In sans définir de mot de passe, veuillez utiliser la suppression directe dans l'application : Profil > Supprimer le compte.",
      errMissingFields: "Veuillez saisir votre e-mail ou nom d'utilisateur, votre mot de passe et cocher la case de confirmation.",
      statusWorking: "Vérification du compte et suppression en cours...",
      errRateLimitLogin: "Trop de tentatives. Veuillez patienter quelques instants avant de réessayer.",
      errInvalidCreds: "Identifiants incorrects ou adresse e-mail non confirmée.",
      statusDeleted: "Votre compte et toutes vos données associées ont été supprimés définitivement.",
      errProtected: "Ce compte est protégé et ne peut pas être supprimé automatiquement.",
      errRateLimitDelete: "Tentatives répétées. Veuillez patienter avant de réessayer.",
      errDeleteFailed: "Impossible de terminer la suppression pour le moment. Veuillez réessayer plus tard.",
      errNetwork: "Erreur de connexion au serveur. Vérifiez votre connexion Internet et réessayez.",

      docTitleRecovery: "Réinitialisation du mot de passe — Vitalingo Biz 360",
      pageTitleRecovery: "Réinitialiser le mot de passe",
      pageIntroRecovery: "Saisissez un nouveau mot de passe puis connectez-vous dans l'application Vitalingo Biz 360.",
      recoveryHint: "Choisissez un mot de passe de 8 à 72 caractères contenant des lettres et des chiffres.",
      newPasswordLabel: "Nouveau mot de passe",
      confirmPasswordLabel: "Confirmer le nouveau mot de passe",
      recoverySubmitBtn: "Enregistrer le nouveau mot de passe",
      errPasswordMismatch: "Les deux mots de passe ne correspondent pas.",
      errPasswordShort: "Le mot de passe doit contenir au moins 8 caractères.",
      errPasswordLong: "Le mot de passe ne doit pas dépasser 72 caractères.",
      errPasswordWeak: "Mot de passe trop faible : incluez des lettres et des chiffres sans répétition simple.",
      statusResetWorking: "Vérification et mise à jour du mot de passe...",
      statusResetSuccess: "Mot de passe mis à jour avec succès. Vous pouvez maintenant vous connecter dans l'application.",
      errSamePassword: "Le nouveau mot de passe doit être différent de l'ancien.",
      errRecoveryExpired: "Ce lien de réinitialisation est expiré ou déjà utilisé. Demandez-en un nouveau dans l'application.",
      errRecoveryFailed: "Impossible de mettre à jour le mot de passe pour le moment. Demandez un nouveau lien.",

      docTitleSignup: "Confirmation de l'e-mail — Vitalingo Biz 360",
      pageTitleSignup: "Confirmation de l'adresse e-mail",
      pageIntroSignup: "Activation de votre compte Vitalingo Biz 360.",
      signupConfirmPrompt: "Cliquez sur le bouton ci-dessous pour finaliser la confirmation de votre adresse e-mail.",
      signupConfirmBtn: "Confirmer mon adresse e-mail",
      statusSignupWorking: "Confirmation de l'e-mail en cours...",
      statusEmailConfirmed: "Votre adresse e-mail est confirmée. Retournez dans l'application et actualisez le statut.",
      errSignupFailed: "Impossible de confirmer l'e-mail ; le lien est peut-être expiré ou déjà utilisé.",

      errAuthLinkInvalid: "Lien invalide ou expiré.",
      errEmbedded: "Pour des raisons de sécurité, cette page ne peut pas être affichée dans un cadre intégré (iframe)."
    },
    en: {
      dir: "ltr",
      docTitleDelete: "Account & Data Deletion — Vitalingo Biz 360",
      pageTitleDelete: "Account & Data Deletion Request — Vitalingo Biz 360",
      pageIntroDelete: "In accordance with Google Play policy, you can permanently delete your account and associated data from inside the app (Profile > Delete Account) or directly on this page by signing in to verify ownership.",
      notice: "Important notice: confirming deletion permanently removes your authentication record, profile, XP, leaderboard ranking, and linked devices. Content moderation reports (post_reports) are anonymized (user ID and email removed), retaining only the report text for safety and moderation.",
      identifierLabel: "Email address or username",
      identifierPlaceholder: "name@example.com",
      passwordLabel: "Password",
      confirmText: "I confirm that I want to permanently delete my account and understand this action cannot be undone.",
      submitBtn: "Confirm and Permanently Delete Account",
      googleTitle: "Google Sign-In Accounts (no password)",
      googleDesc: "If you created your account using Google Sign-In without setting a password, please delete your account directly inside the app under Profile > Delete Account.",
      errMissingFields: "Please enter your email or username, password, and check the confirmation box.",
      statusWorking: "Verifying account and deleting data...",
      errRateLimitLogin: "Too many attempts. Please wait a moment and try again.",
      errInvalidCreds: "Invalid login credentials or email not confirmed yet.",
      statusDeleted: "Your account and all associated data have been permanently deleted.",
      errProtected: "This account is protected and cannot be deleted automatically.",
      errRateLimitDelete: "Too many deletion requests. Please wait a moment and try again.",
      errDeleteFailed: "Unable to complete deletion right now. Please try again later.",
      errNetwork: "Could not reach the server. Check your internet connection and try again.",

      docTitleRecovery: "Reset Password — Vitalingo Biz 360",
      pageTitleRecovery: "Reset Your Password",
      pageIntroRecovery: "Enter a new password for your account, then sign in inside the Vitalingo Biz 360 app.",
      recoveryHint: "Use 8 to 72 characters with both letters and numbers.",
      newPasswordLabel: "New password",
      confirmPasswordLabel: "Confirm new password",
      recoverySubmitBtn: "Save New Password",
      errPasswordMismatch: "Passwords do not match.",
      errPasswordShort: "Password must be at least 8 characters.",
      errPasswordLong: "Password cannot exceed 72 characters.",
      errPasswordWeak: "Password is too weak: include both letters and numbers without simple repeats.",
      statusResetWorking: "Verifying link and updating password...",
      statusResetSuccess: "Password updated successfully. You can now return to the app and sign in.",
      errSamePassword: "New password must be different from your current password.",
      errRecoveryExpired: "This recovery link has expired or was already used. Request a new one from the app.",
      errRecoveryFailed: "Unable to update password right now. Please request a new reset link.",

      docTitleSignup: "Email Confirmation — Vitalingo Biz 360",
      pageTitleSignup: "Email Verification",
      pageIntroSignup: "Activating your Vitalingo Biz 360 account.",
      signupConfirmPrompt: "Click the button below to complete your email verification.",
      signupConfirmBtn: "Confirm Email Address",
      statusSignupWorking: "Confirming your email address...",
      statusEmailConfirmed: "Your email has been confirmed. Return to the app and tap refresh.",
      errSignupFailed: "Unable to confirm email; this link may be expired or already used.",

      errAuthLinkInvalid: "Invalid or expired link.",
      errEmbedded: "For security reasons, this page cannot be used inside an embedded frame."
    }
  };

  function detectInitialLanguage() {
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = (params.get("lang") || "").trim().toLowerCase().slice(0, 2);
      if (qLang && TRANSLATIONS[qLang]) return qLang;
    } catch (_) {}

    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved && TRANSLATIONS[saved]) return saved;
    } catch (_) {}

    const browserLangs = Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language || "en"];

    for (const raw of browserLangs) {
      const code = String(raw || "").trim().toLowerCase().slice(0, 2);
      if (TRANSLATIONS[code]) return code;
    }
    return "en";
  }

  function isWeakPassword(pass) {
    if (TRIVIAL_PASSWORDS.has(pass.toLowerCase())) return true;
    if (new Set(pass).size < 3) return true;
    const hasLetter = /\p{L}/u.test(pass);
    const hasDigit = /\p{N}/u.test(pass);
    return !hasLetter || !hasDigit;
  }

  async function logoutSessionBestEffort(accessToken) {
    if (!accessToken) return;
    try {
      await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
        method: "POST",
        headers: {
          "apikey": SUPABASE_KEY,
          "Authorization": `Bearer ${accessToken}`
        }
      });
    } catch (_) {}
  }

  function cleanBrowserUrl(validLang) {
    try {
      const url = new URL(window.location.href);
      const nextSearch = validLang ? `?lang=${encodeURIComponent(validLang)}` : "";
      window.history.replaceState(null, "", `${url.pathname}${nextSearch}`);
    } catch (_) {}
  }

  let currentLang = detectInitialLanguage();
  let activeMode = "delete";
  let lastStatusState = null;

  let recoveryAccessToken = null;
  let recoveryTokenHash = null;
  let signupTokenHash = null;
  let signupType = "signup";
  let customVerifyToken = null;

  const statusBox = document.getElementById("statusBox");
  const deleteView = document.getElementById("deleteView");
  const recoveryView = document.getElementById("recoveryView");
  const signupView = document.getElementById("signupView");

  const deleteForm = document.getElementById("deleteForm");
  const submitBtn = document.getElementById("submitBtn");

  const recoveryForm = document.getElementById("recoveryForm");
  const recoverySubmitBtn = document.getElementById("recoverySubmitBtn");

  const signupDesc = document.getElementById("signupDesc");
  const signupConfirmBtn = document.getElementById("signupConfirmBtn");

  const langButtons = document.querySelectorAll(".lang-btn");

  function showStatus(isOk, key) {
    lastStatusState = { isOk, key };
    statusBox.classList.remove("hidden", "ok", "err");
    statusBox.classList.add(isOk ? "ok" : "err");
    statusBox.textContent = TRANSLATIONS[currentLang][key];
  }

  function setMode(mode) {
    activeMode = mode;
    deleteView.classList.toggle("hidden", mode !== "delete");
    recoveryView.classList.toggle("hidden", mode !== "recovery");
    signupView.classList.toggle("hidden", mode !== "signup");
  }

  function applyLanguage(lang, persistChoice) {
    if (!TRANSLATIONS[lang]) lang = "en";
    currentLang = lang;
    const t = TRANSLATIONS[lang];

    if (persistChoice) {
      try {
        localStorage.setItem(LANG_STORAGE_KEY, lang);
      } catch (_) {}
    }

    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;

    if (activeMode === "recovery") {
      document.title = t.docTitleRecovery;
      document.getElementById("pageTitle").textContent = t.pageTitleRecovery;
      document.getElementById("pageIntro").textContent = t.pageIntroRecovery;
    } else if (activeMode === "signup") {
      document.title = t.docTitleSignup;
      document.getElementById("pageTitle").textContent = t.pageTitleSignup;
      document.getElementById("pageIntro").textContent = t.pageIntroSignup;
    } else {
      document.title = t.docTitleDelete;
      document.getElementById("pageTitle").textContent = t.pageTitleDelete;
      document.getElementById("pageIntro").textContent = t.pageIntroDelete;
    }

    document.getElementById("noticeBox").textContent = t.notice;
    document.getElementById("identifierLabel").textContent = t.identifierLabel;
    document.getElementById("identifier").placeholder = t.identifierPlaceholder;
    document.getElementById("passwordLabel").textContent = t.passwordLabel;
    document.getElementById("confirmText").textContent = t.confirmText;
    submitBtn.textContent = t.submitBtn;
    document.getElementById("googleTitle").textContent = t.googleTitle;
    document.getElementById("googleDesc").textContent = t.googleDesc;

    document.getElementById("recoveryHint").textContent = t.recoveryHint;
    document.getElementById("newPasswordLabel").textContent = t.newPasswordLabel;
    document.getElementById("confirmPasswordLabel").textContent = t.confirmPasswordLabel;
    recoverySubmitBtn.textContent = t.recoverySubmitBtn;

    signupDesc.textContent = t.signupConfirmPrompt;
    signupConfirmBtn.textContent = t.signupConfirmBtn;

    langButtons.forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    if (lastStatusState) {
      statusBox.classList.remove("hidden", "ok", "err");
      statusBox.classList.add(lastStatusState.isOk ? "ok" : "err");
      statusBox.textContent = t[lastStatusState.key];
    }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang"), true);
    });
  });

  if (window.top !== window.self) {
    setMode("blocked");
    applyLanguage(currentLang, false);
    showStatus(false, "errEmbedded");
    return;
  }

  const searchParams = new URLSearchParams(window.location.search);
  const rawHash = window.location.hash ? window.location.hash.slice(1) : "";
  const hashParams = new URLSearchParams(rawHash);

  const explicitLang = (searchParams.get("lang") || "").trim().toLowerCase().slice(0, 2);
  const preservedLang = TRANSLATIONS[explicitLang] ? explicitLang : "";

  const urlError = hashParams.get("error") || searchParams.get("error");
  const urlErrorCode = (hashParams.get("error_code") || searchParams.get("error_code") || "").toLowerCase();
  const hashAccessToken = hashParams.get("access_token");
  const tokenHash = searchParams.get("token_hash");
  const verifyToken = searchParams.get("verify_token");
  const pkceCode = searchParams.get("code");
  const authType = (hashParams.get("type") || searchParams.get("type") || "").toLowerCase();

  const hasAuthArtifacts = Boolean(
    urlError || urlErrorCode || hashAccessToken || tokenHash || verifyToken || pkceCode || authType || rawHash
  );
  if (hasAuthArtifacts) {
    cleanBrowserUrl(preservedLang);
  }

  if (urlError || urlErrorCode) {
    setMode("delete");
    applyLanguage(currentLang, false);
    const errKey = urlErrorCode === "otp_expired" ? "errRecoveryExpired" : "errAuthLinkInvalid";
    showStatus(false, errKey);
  } else if (verifyToken) {
    customVerifyToken = verifyToken;
    setMode("signup");
    applyLanguage(currentLang, false);
    signupConfirmBtn.classList.remove("hidden");
  } else if (authType === "recovery" && (hashAccessToken || tokenHash)) {
    recoveryAccessToken = hashAccessToken || null;
    recoveryTokenHash = tokenHash || null;
    setMode("recovery");
    applyLanguage(currentLang, false);
  } else if ((authType === "signup" || authType === "email_change") && (hashAccessToken || tokenHash)) {
    setMode("signup");
    applyLanguage(currentLang, false);

    if (hashAccessToken) {
      signupDesc.classList.add("hidden");
      showStatus(true, "statusEmailConfirmed");
      void logoutSessionBestEffort(hashAccessToken);
    } else if (tokenHash) {
      signupTokenHash = tokenHash;
      signupType = authType;
      signupConfirmBtn.classList.remove("hidden");
    }
  } else if (pkceCode) {
    setMode("delete");
    applyLanguage(currentLang, false);
    showStatus(false, "errAuthLinkInvalid");
  } else {
    setMode("delete");
    applyLanguage(currentLang, false);
  }

  deleteForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const identifier = document.getElementById("identifier").value.trim();
    const password = document.getElementById("password").value;
    const confirmed = document.getElementById("confirmCheck").checked;

    if (!identifier || !password || !confirmed) {
      showStatus(false, "errMissingFields");
      return;
    }

    submitBtn.disabled = true;
    showStatus(true, "statusWorking");

    let userToken = null;
    try {
      const isEmail = identifier.includes("@");
      const loginUrl = isEmail
        ? `${SUPABASE_URL}/auth/v1/token?grant_type=password`
        : `${SUPABASE_URL}/functions/v1/login-by-username`;

      const loginPayload = isEmail
        ? { email: identifier, password }
        : { username: identifier, password };

      const loginRes = await fetch(loginUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": SUPABASE_KEY
        },
        body: JSON.stringify(loginPayload)
      });

      const loginData = await loginRes.json().catch(() => ({}));
      if (!loginRes.ok || !loginData.access_token) {
        document.getElementById("password").value = "";
        if (loginRes.status === 429) {
          showStatus(false, "errRateLimitLogin");
        } else {
          showStatus(false, "errInvalidCreds");
        }
        return;
      }

      userToken = loginData.access_token;

      const deleteRes = await fetch(`${SUPABASE_URL}/functions/v1/delete-account`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": SUPABASE_KEY,
          "Authorization": `Bearer ${userToken}`
        },
        body: "{}"
      });

      const deleteData = await deleteRes.json().catch(() => ({}));
      if (deleteRes.ok && deleteData.ok) {
        deleteForm.reset();
        showStatus(true, "statusDeleted");
        return;
      }

      document.getElementById("password").value = "";
      const errCode = deleteData.error || "";
      if (deleteRes.status === 403 || errCode === "PROTECTED_ACCOUNT") {
        showStatus(false, "errProtected");
      } else if (deleteRes.status === 429 || errCode === "RATE_LIMITED") {
        showStatus(false, "errRateLimitDelete");
      } else {
        showStatus(false, "errDeleteFailed");
      }
    } catch (_err) {
      document.getElementById("password").value = "";
      showStatus(false, "errNetwork");
    } finally {
      userToken = null;
      submitBtn.disabled = false;
    }
  });

  recoveryForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const newPass = document.getElementById("newPassword").value;
    const confirmPass = document.getElementById("confirmPassword").value;

    if (newPass !== confirmPass) {
      showStatus(false, "errPasswordMismatch");
      return;
    }
    if (newPass.length < 8) {
      showStatus(false, "errPasswordShort");
      return;
    }
    if (newPass.length > 72) {
      showStatus(false, "errPasswordLong");
      return;
    }
    if (isWeakPassword(newPass)) {
      showStatus(false, "errPasswordWeak");
      return;
    }

    if (!recoveryAccessToken && !recoveryTokenHash) {
      showStatus(false, "errRecoveryExpired");
      return;
    }

    recoverySubmitBtn.disabled = true;
    showStatus(true, "statusResetWorking");

    try {
      if (!recoveryAccessToken && recoveryTokenHash) {
        const verifyRes = await fetch(`${SUPABASE_URL}/auth/v1/verify`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "apikey": SUPABASE_KEY
          },
          body: JSON.stringify({
            token_hash: recoveryTokenHash,
            type: "recovery"
          })
        });

        const verifyData = await verifyRes.json().catch(() => ({}));
        if (!verifyRes.ok || !verifyData.access_token) {
          recoveryTokenHash = null;
          showStatus(false, "errRecoveryExpired");
          return;
        }

        recoveryAccessToken = verifyData.access_token;
        recoveryTokenHash = null;
      }

      const updateRes = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "apikey": SUPABASE_KEY,
          "Authorization": `Bearer ${recoveryAccessToken}`
        },
        body: JSON.stringify({ password: newPass })
      });

      const updateData = await updateRes.json().catch(() => ({}));
      if (updateRes.ok) {
        const tokenToLogout = recoveryAccessToken;
        recoveryAccessToken = null;
        recoveryTokenHash = null;
        recoveryForm.reset();
        recoveryForm.classList.add("hidden");
        document.getElementById("recoveryHint").classList.add("hidden");
        showStatus(true, "statusResetSuccess");
        await logoutSessionBestEffort(tokenToLogout);
        return;
      }

      const errCode = String(updateData.error_code || "").toLowerCase();
      const errMsg = String(updateData.msg || updateData.message || "").toLowerCase();

      if (errCode === "same_password" || errMsg.includes("different from the old password")) {
        showStatus(false, "errSamePassword");
      } else if (updateRes.status === 422 && (errMsg.includes("weak") || errMsg.includes("password"))) {
        showStatus(false, "errPasswordWeak");
      } else if (updateRes.status === 401 || updateRes.status === 403) {
        recoveryAccessToken = null;
        showStatus(false, "errRecoveryExpired");
      } else {
        showStatus(false, "errRecoveryFailed");
      }
    } catch (_err) {
      showStatus(false, "errNetwork");
    } finally {
      recoverySubmitBtn.disabled = false;
    }
  });

  signupConfirmBtn.addEventListener("click", async () => {
    if (customVerifyToken) {
      signupConfirmBtn.disabled = true;
      showStatus(true, "statusSignupWorking");

      try {
        const res = await fetch(`${SUPABASE_URL}/functions/v1/confirm-email-verification`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "apikey": SUPABASE_KEY
          },
          body: JSON.stringify({ token: customVerifyToken })
        });
        const data = await res.json().catch(() => ({}));
        customVerifyToken = null;

        if (!res.ok || !data.ok) {
          if (res.status === 429) {
            showStatus(false, "errRateLimitDelete");
          } else {
            showStatus(false, "errSignupFailed");
          }
          return;
        }

        signupDesc.classList.add("hidden");
        signupConfirmBtn.classList.add("hidden");
        showStatus(true, "statusEmailConfirmed");
      } catch (_err) {
        showStatus(false, "errNetwork");
      } finally {
        signupConfirmBtn.disabled = false;
      }
      return;
    }

    if (!signupTokenHash) {
      showStatus(false, "errSignupFailed");
      return;
    }

    signupConfirmBtn.disabled = true;
    showStatus(true, "statusSignupWorking");

    try {
      const verifyRes = await fetch(`${SUPABASE_URL}/auth/v1/verify`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": SUPABASE_KEY
        },
        body: JSON.stringify({
          token_hash: signupTokenHash,
          type: signupType
        })
      });

      const verifyData = await verifyRes.json().catch(() => ({}));
      signupTokenHash = null;

      if (!verifyRes.ok) {
        showStatus(false, "errSignupFailed");
        return;
      }

      signupDesc.classList.add("hidden");
      signupConfirmBtn.classList.add("hidden");
      showStatus(true, "statusEmailConfirmed");
      await logoutSessionBestEffort(verifyData.access_token || null);
    } catch (_err) {
      showStatus(false, "errNetwork");
    } finally {
      signupConfirmBtn.disabled = false;
    }
  });
})();
