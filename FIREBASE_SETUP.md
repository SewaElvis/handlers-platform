# Firebase enrollment setup

Enrollment records and status updates are stored in Cloud Firestore so they sync across devices.

1. Enable Cloud Firestore for the `handlers-academy-platform` Firebase project.
2. Deploy the included security rules from the repository root:

   ```powershell
   firebase deploy --only firestore:rules
   ```

3. In Firebase Authentication, create each staff account with email and password.
4. For each staff user, copy the Authentication user UID. In Firestore, create a document at `staff/{uid}` with this field:

   ```json
   { "active": true }
   ```

   This document grants Staff access. Students cannot create or change staff records.
5. Students can submit an enrollment with or without signing in. To see the application in Student Portal, sign in with the same email address used on the enrollment form.

New applications start as `pending`. Staff status changes are restricted by the rules and appear in the matching Student Portal in real time.
