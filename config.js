/**
 * ==========================================
 * BOOKSTORE TEMPLATE - DEPLOYMENT INSTRUCTIONS
 * ==========================================
 *
 * 1. HOW TO DEPLOY ON GITHUB PAGES:
 * - Create a new, public repository on GitHub.
 * - Upload all the files from this template folder directly into the root of the repository.
 * - Go to your repository's "Settings" > "Pages".
 * - Under "Build and deployment", select "Deploy from a branch", choose the "main" (or "master") branch, and click Save.
 * - Your site will be live at your GitHub Pages URL in a few minutes.
 *
 * 2. HOW TO CHANGE STORE NAME:
 * - Simply update the `storeName` property inside the `window.STORE_CONFIG` object below.
 * - The website will automatically update all instances of the name dynamically.
 *
 * 3. HOW TO CREATE FIRST ADMIN ACCOUNT IN FIREBASE CONSOLE:
 * - Go to your project in the Firebase Console (console.firebase.google.com).
 * - Navigate to "Build" > "Authentication".
 * - Go to the "Sign-in method" tab and enable "Email/Password".
 * - Go to the "Users" tab and click "Add user".
 * - Enter the admin's email and a secure password, then click "Add user".
 * - The store owner will use these credentials on the `admin-login.html` page.
 *
 * 4. HOW TO SET FIRESTORE SECURITY RULES:
 * - In the Firebase Console, go to "Build" > "Firestore Database".
 * - Click the "Rules" tab.
 * - Paste the following rules and click "Publish":
 *
 * rules_version = '2';
 * service cloud.firestore {
 *   match /databases/{database}/documents {
 *
 *     // Books: anyone can read, only logged-in users can write
 *     match /books/{bookId} {
 *       allow read: if true;
 *       allow write: if request.auth != null;
 *     }
 *
 *     // Orders: anyone can create, only logged-in users can read/update/delete
 *     match /orders/{orderId} {
 *       allow create: if true;
 *       allow read, update, delete: if request.auth != null;
 *     }
 *
 *     // Users: each user can read their own doc; only logged-in users can create their own doc
 *     match /users/{userId} {
 *       allow read: if request.auth != null && request.auth.uid == userId;
 *       allow create: if request.auth != null && request.auth.uid == userId;
 *       allow update, delete: if false; // managed via Firebase Console only
 *     }
 *   }
 * }
 *
 * 5. HOW TO SET FIREBASE STORAGE RULES (NEW - لرفع الصور):
 * - In the Firebase Console, go to "Build" > "Storage".
 * - Click the "Rules" tab.
 * - Paste the following rules and click "Publish":
 *
 * rules_version = '2';
 * service firebase.storage {
 *   match /b/{bucket}/o {
 *     match /book-covers/{allPaths=**} {
 *       allow read: if true;
 *       allow write: if request.auth != null;
 *     }
 *   }
 * }
 * ==========================================
 */

window.STORE_CONFIG = {
    // اسم المتجر (يظهر تلقائياً في الهيدر والفوتر وعنوان الصفحة)
    storeName: "My Bookstore",

    // شعار المتجر (اتركه فارغاً "" ليظهر اسم المتجر نصياً بدل الصورة)
    logoUrl: "",

    // الألوان الرئيسية للموقع (هويّة عصرية راقية باللون الكحلي الداكن مع الذهبي الدافئ)
    primaryColor: "#0f172a",
    accentColor: "#d97706",

    // بيانات الربط مع مشروع Firebase الخاص بك
    firebase: {
        apiKey: "AIzaSyBO8TipZ8rVcYt4SbOyuk8Lkft5nMqW3NU",
        authDomain: "my-bookstore-app-557ca.firebaseapp.com",
        projectId: "my-bookstore-app-557ca",
        storageBucket: "my-bookstore-app-557ca.firebasestorage.app",
        messagingSenderId: "80891025083",
        appId: "1:80891025083:web:1d5fab197e724db9a6bb9e"
    },

    // اللغة الافتراضية عند فتح الموقع لأول مرة
    defaultLang: "ar",

    // العملة المعروضة بجانب الأسعار
    currency: "DZD",

    // روابط صفحات التواصل الاجتماعي (اترك الرابط فارغاً "" إذا كنت لا تريد إظهاره)
    socialLinks: {
        instagram: "https://www.instagram.com/moha._.sebabti?igsh=NTQweDB5NGVwdTJ4",
        facebook: "https://www.facebook.com/profile.php?id=100072589303180",
        whatsapp: "+213779081293" // رقم الهاتف المباشر أو رابط wa.me
    }
};
