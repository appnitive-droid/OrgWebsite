import { siteConfig } from "@/src/config/site";
import type { PrivacyPolicyConfig } from "@/src/data/privacyPolicies";

// Draft only: verify the Android release dependencies, SDK configuration, and
// Google Play Data safety declaration before publishing this as an effective policy.
// Firebase Crashlytics was mentioned as a possibility, not a confirmed integration.
export const nooroneIslamPrivacyPolicy = {
  slug: "noorone-islam",
  appName: "NoorOne Islam",
  summary:
    "Privacy information for NoorOne Islam, including approximate location, prayer reminders, and your privacy choices.",
  developerName: siteConfig.companyName,
  effectiveDate: "Pending verification",
  lastUpdated: "November 26, 2026 (draft)",
  introduction:
    "NoorOne Islam is an Android app developed by Appnitive Technologies. It provides Qibla Compass, Prayer Times, Salah Guide, Wudu Guide, 99 Names of Allah, and Tasbeeh Counter. This draft describes the privacy practices confirmed so far. Third-party data handling still requires verification before this policy takes effect.",
  dataCollected: [
    {
      title: "Approximate location",
      description:
        "The app accesses approximate location with your permission to determine Qibla direction and calculate prayer times. Location is used only while the app is in use, processed on your device, and is not sent to Appnitive Technologies or another service.",
    },
    {
      title: "Accounts and stored app data",
      description:
        "The current app does not offer account creation. The developer reports that the app does not store user data. This statement does not establish whether third-party diagnostic services process or retain information; that remains under verification.",
    },
    {
      title: "Diagnostics and other third-party data",
      description:
        "The developer has indicated that a third-party service may receive user data. The service, data categories, collection settings, and purposes have not yet been confirmed. This draft must not be read as a statement that no diagnostic or device information is collected.",
    },
  ],
  permissions: [
    {
      title: "Approximate location",
      description:
        "Used for Qibla direction and prayer times while you use the app. The app does not request precise or background location access. Denying or revoking location permission prevents the app from using your device location for these features.",
    },
    {
      title: "Notifications",
      description:
        "Used to display prayer reminders. You can allow or disable notifications in Android settings. Disabling notifications stops prayer-reminder notifications.",
    },
  ],
  dataUsage: [
    "Use approximate location on your device to determine Qibla direction and calculate prayer times.",
    "Display prayer reminders when notifications are allowed.",
    "Any additional use of information by diagnostic services remains to be verified and disclosed before this policy is finalized.",
  ],
  thirdPartyServices: [
    {
      name: "Diagnostic services — verification pending",
      purpose:
        "Firebase Crashlytics has been mentioned as a possible integration, but its use is unconfirmed. Provider names, data received, purposes, privacy-policy links, retention, and deletion procedures will be added after the production app configuration is verified.",
    },
  ],
  dataSharing: [
    "NoorOne Islam does not display advertisements.",
    "The app does not transmit your approximate location to Appnitive Technologies or other services.",
    "Other disclosures to third-party services, including any diagnostic data, are pending verification. This draft does not claim that no data is shared.",
  ],
  dataRetention: [
    "The current app has no user accounts and, according to the developer, does not store user data. Location is processed on the device for the features described above.",
    "Whether diagnostic providers store information, their retention periods, and any deletion procedures still require confirmation. No retention period or deletion commitment for those providers has been established in this draft.",
  ],
  security: [
    "Android permission controls let you manage location and notification access. The confirmed location processing takes place on your device.",
    "Any security measures for third-party processing, including transmission and storage protections, must be verified before the policy is finalized.",
    "No method of electronic processing or storage can guarantee absolute security.",
  ],
  childrenPrivacy:
    "NoorOne Islam is intended for people aged 13 and older and is not directed to children under 13. Parents or guardians with concerns about a child's information can contact Appnitive Technologies using the address below. Any child-related handling by third-party services still requires verification.",
  userRights: [
    "Grant or revoke approximate location permission in Android settings to control access to your device location.",
    "Allow or disable prayer-reminder notifications in Android settings.",
    "There is no NoorOne Islam account to delete in the current app. Clearing app storage or uninstalling an app does not itself request deletion from a third-party provider.",
    "Contact Appnitive Technologies with privacy questions or requests. The process for deleting any third-party diagnostic records remains to be confirmed.",
  ],
  policyChanges:
    "The final policy will be published at this address with an effective date after outstanding data-handling details have been verified. Later changes will be reflected by an updated date and, where appropriate, an in-app notice.",
  contactEmail: siteConfig.privacyEmail,
} satisfies PrivacyPolicyConfig;
