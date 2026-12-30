import { siteConfig } from "@/src/config/site";

export type PolicySection = {
  readonly title: string;
  readonly description: string;
};

export type ThirdPartyService = {
  readonly name: string;
  readonly purpose: string;
  readonly privacyPolicyUrl?: string;
  readonly enabled?: boolean;
};

export type PrivacyPolicyConfig = {
  readonly slug: string;
  readonly appName: string;
  /** Leave out for Android apps. */
  readonly platform?: "web";
  readonly summary: string;
  readonly developerName: string;
  readonly effectiveDate: string;
  readonly lastUpdated: string;
  readonly introduction: string;
  readonly dataCollected: readonly PolicySection[];
  readonly permissions: readonly PolicySection[];
  readonly dataUsage: readonly string[];
  readonly thirdPartyServices: readonly ThirdPartyService[];
  readonly dataSharing: readonly string[];
  readonly dataRetention: readonly string[];
  readonly security: readonly string[];
  readonly childrenPrivacy: string;
  readonly userRights: readonly string[];
  readonly policyChanges: string;
  readonly contactEmail: string;
};

const initialPolicyDate = "July 14, 2026";

// Before publishing, verify every permission, SDK, data type, retention statement and third-party service against the final production application and Google Play Data safety form.
export const privacyPolicies = [
  {
    slug: "step-tracker",
    appName: "Step Tracker",
    summary: "How Step Tracker handles activity information, route location, notifications, and locally stored progress.",
    developerName: siteConfig.companyName,
    effectiveDate: initialPolicyDate,
    lastUpdated: initialPolicyDate,
    introduction:
      "This Privacy Policy explains how Step Tracker processes information when you use the application. Step Tracker is designed as a local-first activity companion. Most activity records and preferences are stored on your device, while specific platform or map services are used only for the features described below.",
    dataCollected: [
      {
        title: "Activity and progress information",
        description:
          "The app processes step counts, goals, activity sessions, distance, estimated calories, reminder preferences, and related progress history so it can present activity summaries and trends.",
      },
      {
        title: "Route information",
        description:
          "When you actively start an outdoor walk or run, the app processes location points needed to record and display that route. Location is not continuously collected by Step Tracker while route tracking is inactive.",
      },
      {
        title: "App settings",
        description:
          "Settings such as goals, units, notification choices, widget preferences, and tracking options are stored locally so the app can operate as you configured it.",
      },
    ],
    permissions: [
      {
        title: "Physical activity / activity recognition",
        description:
          "Used to detect steps and support activity tracking on compatible Android devices.",
      },
      {
        title: "Precise or approximate location",
        description:
          "Used only when you actively start an outdoor route-tracking session, so the app can measure and display the route, distance, and related session details.",
      },
      {
        title: "Notifications",
        description:
          "Used for reminders, tracking status, and progress notifications that you enable or that are required to keep an active tracking session visible.",
      },
    ],
    dataUsage: [
      "Count steps and calculate activity progress, distance, and estimated calories.",
      "Record and display an outdoor walk or run only after you start route tracking.",
      "Save goals, history, settings, widgets, and reminder preferences on your device.",
      "Provide activity reminders and active-session notifications.",
      "Maintain and improve the reliability of the features you use.",
    ],
    thirdPartyServices: [
      {
        name: "Google Maps Platform and Google Play services",
        purpose:
          "Used to obtain device location during an active route session and to display the recorded route on a map. Google may process technical and map-request information under its own terms and privacy policy.",
        privacyPolicyUrl: "https://policies.google.com/privacy",
      },
    ],
    dataSharing: [
      "Step Tracker does not sell health or activity information.",
      "Route-related information may be processed by the map and location services described above when you use route tracking.",
      "Information may be disclosed if required by applicable law or a valid legal process.",
      "Information may be shared only when you deliberately use an Android sharing feature or otherwise direct the app to share it.",
    ],
    dataRetention: [
      "Activity history, goals, sessions, and settings are stored locally for as long as they remain in the app's local storage.",
      "You can remove records using available app controls or clear the app's storage through Android settings. Uninstalling the app generally removes local app data, subject to your device and account backup settings.",
      "Map and platform providers may retain information according to their own policies when their services are used.",
    ],
    security: [
      "Step Tracker limits processing to the permissions and features described in this policy and relies on Android's application storage protections for local records.",
      "No method of electronic storage or processing is completely secure, so absolute security cannot be guaranteed.",
    ],
    childrenPrivacy:
      "Step Tracker is not directed to children under 13. If you are a parent or guardian and believe a child has provided information through the app, contact us so we can review the situation and take appropriate action.",
    userRights: [
      "Choose whether to grant activity, location, and notification permissions through Android settings.",
      "Stop route-location processing by ending the active route session or revoking location permission.",
      "Review or delete locally stored records using available app controls, or clear the app's storage from device settings.",
      "Contact us with questions or requests concerning this policy.",
    ],
    policyChanges:
      "We may update this policy when Step Tracker's features, permissions, service providers, or legal obligations change. The revised policy will be posted at this URL with an updated date. Material changes may also be communicated in the app when appropriate.",
    contactEmail: siteConfig.privacyEmail,
  },
  {
    slug: "auto-brightness",
    appName: "Auto Brightness",
    summary: "How Auto Brightness handles display profiles, automation settings, usage access, and accessibility features.",
    developerName: siteConfig.companyName,
    effectiveDate: initialPolicyDate,
    lastUpdated: initialPolicyDate,
    introduction:
      "This Privacy Policy explains how Auto Brightness processes information to manage brightness, screen filters, profiles, schedules, widgets, and per-app automation. The app is designed to keep its profiles and settings on your device and requests elevated Android access only for features you choose to enable.",
    dataCollected: [
      {
        title: "Brightness profiles and preferences",
        description:
          "The app stores brightness levels, screen-filter settings, extra-dim preferences, profiles, widget settings, and other display choices locally on your device.",
      },
      {
        title: "Schedules and automation state",
        description:
          "The app stores schedules, active automation state, and related timing preferences so it can apply your selected display behavior.",
      },
      {
        title: "Foreground-app information",
        description:
          "If you enable per-app profiles, the app uses usage access and an accessibility service to identify the foreground app and apply the brightness or filter profile you assigned to it. This information is used for that on-device automation.",
      },
    ],
    permissions: [
      {
        title: "Modify system settings",
        description:
          "Used to change the device's screen-brightness setting when you apply a profile, schedule, widget action, or automation.",
      },
      {
        title: "Display over other apps",
        description:
          "Used only when a screen filter or extra-dim overlay is enabled so the selected visual filter can appear above other apps.",
      },
      {
        title: "Usage access",
        description:
          "Used for foreground-app detection when per-app brightness or filter automation is enabled.",
      },
      {
        title: "Accessibility service",
        description:
          "Used to detect foreground-app changes so Auto Brightness can apply the profile you assigned to that app. Accessibility data is not used for advertising or user profiling and is not sold.",
      },
      {
        title: "Notifications",
        description:
          "Used to show active profile, schedule, overlay, or background-functionality status and related controls where Android requires or supports them.",
      },
    ],
    dataUsage: [
      "Apply brightness, screen-filter, and extra-dim settings selected by you.",
      "Run schedules and device-local automation that you configure.",
      "Detect the foreground app for per-app profiles when you enable that feature.",
      "Save profiles, schedules, preferences, widget configuration, and active automation state locally.",
      "Provide operational notifications and controls for enabled background functionality.",
    ],
    thirdPartyServices: [],
    dataSharing: [
      "Accessibility and foreground-app information is not sold, shared for advertising, or used outside the app's core display-automation functionality.",
      "The current core implementation does not transmit profiles, schedules, or display preferences to an Appnitive server.",
      "Information may be disclosed if required by applicable law or a valid legal process.",
      "Information is shared only when you deliberately use a system sharing feature or otherwise direct the app to do so.",
    ],
    dataRetention: [
      "Profiles, schedules, settings, and automation state remain in local app storage until you delete them, reset the app, clear app storage, or uninstall the app.",
      "Android or account backup features may retain or restore some app data according to your device settings and the platform provider's policies.",
      "Foreground-app events are used to apply enabled automation and are not retained as an advertising or behavioral profile.",
    ],
    security: [
      "Auto Brightness limits accessibility and usage-access processing to the on-device features described above and relies on Android's application storage and permission controls.",
      "Because no storage or processing method is completely secure, absolute security cannot be guaranteed.",
    ],
    childrenPrivacy:
      "Auto Brightness is not directed to children under 13. If you are a parent or guardian and believe a child has provided information through the app, contact us so we can review the situation and take appropriate action.",
    userRights: [
      "Enable or disable system-settings, overlay, usage-access, accessibility, and notification access through Android settings.",
      "Disable per-app automation to stop foreground-app detection for that feature.",
      "Edit or delete profiles, schedules, and preferences using available app controls, or clear the app's storage from device settings.",
      "Contact us with questions or requests concerning this policy.",
    ],
    policyChanges:
      "We may update this policy when Auto Brightness's features, permissions, service providers, or legal obligations change. The revised policy will be posted at this URL with an updated date. Material changes may also be communicated in the app when appropriate.",
    contactEmail: siteConfig.privacyEmail,
  },
  {
    slug: "focusguard",
    appName: "FocusGuard",
    summary: "How FocusGuard handles app-usage information, blocking rules, focus sessions, and accessibility access.",
    developerName: siteConfig.companyName,
    effectiveDate: initialPolicyDate,
    lastUpdated: initialPolicyDate,
    introduction:
      "This Privacy Policy explains how FocusGuard processes information to show app-usage insights and enforce the focus rules you create. FocusGuard is designed to perform its core usage analysis and blocking functions on your device and to keep rules, sessions, and summaries in local app storage.",
    dataCollected: [
      {
        title: "Application usage information",
        description:
          "The app processes which applications are used and for how long so it can calculate usage summaries, evaluate limits, and determine when a configured focus rule applies.",
      },
      {
        title: "Focus rules and sessions",
        description:
          "Blocked-app selections, limits, schedules, focus sessions, preferences, and related rule state are stored locally so the app can provide the controls you configure.",
      },
      {
        title: "Blocking events and summaries",
        description:
          "The app processes foreground-app changes and device-local rule events to detect selected distracting apps, enforce limits, and present usage or focus summaries.",
      },
    ],
    permissions: [
      {
        title: "Usage access",
        description:
          "Used to calculate application usage, show device-local usage summaries, evaluate configured limits, and support focus-rule enforcement.",
      },
      {
        title: "Accessibility service",
        description:
          "Used to detect when a selected distracting app opens and apply the focus rule or blocking behavior you configured. Accessibility data is not sold, shared for advertising, or used outside FocusGuard's core blocking functionality.",
      },
      {
        title: "Notifications",
        description:
          "Used for focus-session status, reminders, rule activity, and other operational information that you enable or Android requires for background work.",
      },
    ],
    dataUsage: [
      "Calculate application-usage summaries and progress on your device.",
      "Detect selected distracting apps and enforce the limits, schedules, or focus rules you configure.",
      "Store blocked-app selections, rules, limits, schedules, focus sessions, preferences, and summaries locally.",
      "Provide focus-session and reminder notifications.",
      "Maintain and improve the reliability of core focus and blocking features.",
    ],
    thirdPartyServices: [],
    dataSharing: [
      "Accessibility data and app-usage information are not sold, shared for advertising, or used outside the app's core usage-insight and blocking functionality.",
      "The current core implementation does not transmit focus rules, app-usage summaries, or session history to an Appnitive server.",
      "Information may be disclosed if required by applicable law or a valid legal process.",
      "Information is shared only when you deliberately use a system sharing feature or otherwise direct the app to do so.",
    ],
    dataRetention: [
      "Rules, schedules, focus sessions, and usage summaries remain in local app storage until removed through available app controls or until app storage is cleared.",
      "Uninstalling the app generally removes local app data, subject to Android and account backup settings that may retain or restore some information.",
      "Usage-access information is queried and processed as needed for enabled features; any summaries retained by FocusGuard are stored locally.",
    ],
    security: [
      "FocusGuard limits accessibility and usage-access processing to the device-local purposes described in this policy and relies on Android's storage and permission protections.",
      "No electronic storage or processing method is completely secure, so absolute security cannot be guaranteed.",
    ],
    childrenPrivacy:
      "FocusGuard is not directed to children under 13. If you are a parent or guardian and believe a child has provided information through the app, contact us so we can review the situation and take appropriate action.",
    userRights: [
      "Grant or revoke usage access, accessibility access, and notification permission through Android settings.",
      "Pause or remove configured focus rules and blocked-app selections using available app controls.",
      "Delete locally stored sessions, summaries, or settings where the app provides that control, or clear app storage through device settings.",
      "Contact us with questions or requests concerning this policy.",
    ],
    policyChanges:
      "We may update this policy when FocusGuard's features, permissions, service providers, or legal obligations change. The revised policy will be posted at this URL with an updated date. Material changes may also be communicated in the app when appropriate.",
    contactEmail: siteConfig.privacyEmail,
  },
  {
    slug: "geotag-camera",
    appName: "GeoTag Camera",
    summary: "How GeoTag Camera handles camera media, location details, on-device storage, and map services.",
    developerName: siteConfig.companyName,
    effectiveDate: initialPolicyDate,
    lastUpdated: initialPolicyDate,
    introduction:
      "This Privacy Policy explains how GeoTag Camera processes information when you capture or work with geotagged photos and videos. Media and related settings are handled on your device unless you deliberately use a feature that shares or uploads them. Location is used when you capture or process geotagged media and for the related map features described below.",
    dataCollected: [
      {
        title: "Photos, videos, and media details",
        description:
          "The app processes photos and videos you capture or select, along with presentation details such as timestamps, overlays, and available media metadata, so you can create and manage geotagged media.",
      },
      {
        title: "Location information",
        description:
          "When you use geotagging or related map features, the app processes precise or approximate location to add coordinates and location context to the media you are capturing or processing.",
      },
      {
        title: "Camera preferences",
        description:
          "Camera, overlay, display, and related application settings are stored locally so the app can remember your choices.",
      },
      {
        title: "Audio for video recording",
        description:
          "If you record video with sound, the app processes microphone audio as part of the video you choose to create.",
      },
    ],
    permissions: [
      {
        title: "Camera",
        description:
          "Used to preview the camera and capture photos or videos when you choose to do so.",
      },
      {
        title: "Precise or approximate location",
        description:
          "Used when you capture or process geotagged media and when a location or map feature requires coordinates.",
      },
      {
        title: "Photos, videos, or device media",
        description:
          "Used to save captured media and to let you select, view, or process compatible media already on your device, subject to the Android version and permission model.",
      },
      {
        title: "Microphone",
        description:
          "Used only when you choose to record video with audio. It is not required for taking a still photo.",
      },
    ],
    dataUsage: [
      "Capture, save, display, and process photos or videos selected by you.",
      "Add coordinates and available location context to geotagged media when you use that feature.",
      "Show location context on a map where the app provides a map view.",
      "Apply your selected timestamp, location, or visual-overlay settings.",
      "Prepare media for sharing only after you initiate a system share or another explicit export action.",
    ],
    thirdPartyServices: [
      {
        name: "Google Maps Platform and Google Play services",
        purpose:
          "Used for device-location functionality and map display when you use geotagging or a map view. Google may process technical, location, and map-request information under its own terms and privacy policy.",
        privacyPolicyUrl: "https://policies.google.com/privacy",
      },
      {
        name: "External weather provider",
        purpose:
          "Reserved for a future weather feature. Enable and identify the production provider here only after the feature and its data flow have been verified.",
        enabled: false,
      },
    ],
    dataSharing: [
      "Photos and videos remain on your device unless you explicitly share, export, or upload them using a feature you choose.",
      "Location and map-request information may be processed by the Google services described above when you use geotagging or map features.",
      "Information may be disclosed if required by applicable law or a valid legal process.",
      "GeoTag Camera does not automatically upload your media to an Appnitive server as part of the core functionality described in this policy.",
    ],
    dataRetention: [
      "Captured or selected media remains in device storage until you delete it using the app, a gallery or file-management tool, or another available device control.",
      "App preferences remain in local app storage until reset, cleared, or removed. Android or account backup settings may retain or restore some app data.",
      "Map and platform providers may retain information according to their own policies when their services are used.",
    ],
    security: [
      "GeoTag Camera relies on Android's permission, application-storage, and media-storage protections and processes camera, location, and microphone access only for the features described above.",
      "Media may contain sensitive visual, audio, location, or metadata information. Review media before sharing it with another person or service.",
      "No electronic storage or processing method is completely secure, so absolute security cannot be guaranteed.",
    ],
    childrenPrivacy:
      "GeoTag Camera is not directed to children under 13. If you are a parent or guardian and believe a child has provided information through the app, contact us so we can review the situation and take appropriate action.",
    userRights: [
      "Grant or revoke camera, location, media, and microphone permissions through Android settings.",
      "Use the app without adding location where the selected feature permits, or revoke location access to stop app-level location processing.",
      "Review and delete media through available app or device controls and clear local preferences through Android settings.",
      "Decide whether to share or export any photo or video.",
      "Contact us with questions or requests concerning this policy.",
    ],
    policyChanges:
      "We may update this policy when GeoTag Camera's features, permissions, service providers, or legal obligations change. The revised policy will be posted at this URL with an updated date. Material changes may also be communicated in the app when appropriate.",
    contactEmail: siteConfig.privacyEmail,
  },
  {
    slug: "properpdf",
    appName: "ProperPdf",
    summary: "How ProperPdf handles documents, images, scans, signatures, recent-file details, and locally processed PDF tools.",
    developerName: siteConfig.companyName,
    effectiveDate: "July 29, 2026",
    lastUpdated: "July 29, 2026",
    introduction:
      "This Privacy Policy explains how ProperPdf processes information when you read, scan, create, edit, protect, sign, convert, save, or share PDF documents. The PDF tools described in this policy are designed to process your selected documents on your device. ProperPdf accesses only files, images, folders, or scanner results that you deliberately select through an app or Android system workflow.",
    dataCollected: [
      {
        title: "Documents and images selected by you",
        description:
          "The app processes PDFs and images that you choose so it can read documents; merge, split, crop, compress, lock, unlock, or remove pages; convert between PDFs and images; and create other outputs requested by you.",
      },
      {
        title: "Scanned documents",
        description:
          "When you start the Scan Document tool, the scanner workflow processes the pages you capture and returns a PDF result for you to review, save, or continue processing.",
      },
      {
        title: "Signatures and document edits",
        description:
          "If you use the signing tool, the app processes the signature you draw or enter, its placement, and the selected document so it can create the signed output you request.",
      },
      {
        title: "Recent-file information and preferences",
        description:
          "The app stores limited local details such as file name, file location or document URI, tool used, timestamp, file size when available, recent saved outputs, and application preferences so you can reopen recent work and retain your settings.",
      },
    ],
    permissions: [
      {
        title: "Files, documents, images, and folders selected by you",
        description:
          "ProperPdf uses Android's document and folder pickers to access only the source files and output locations you choose. The app does not require broad access to scan your entire device library for these workflows.",
      },
      {
        title: "Document scanner and camera workflow",
        description:
          "When you start document scanning, Google Play services provides the scanner and camera workflow. ProperPdf receives the scan result you approve; the app does not declare its own direct camera permission for this feature.",
      },
      {
        title: "Network access",
        description:
          "The app declares internet access to support platform-service availability, including the Google document-scanner service. The PDF editing and conversion operations described in this policy are designed to run on your device.",
      },
    ],
    dataUsage: [
      "Open and render documents that you deliberately select or send to ProperPdf.",
      "Create the PDF, image, scan, signature, security, compression, page, or conversion output requested by you.",
      "Save outputs to the document, folder, or sharing destination you choose.",
      "Maintain a device-local recent-files list and local copies of saved outputs for convenient reopening.",
      "Remember application preferences and support reliable operation of the document tools.",
    ],
    thirdPartyServices: [
      {
        name: "Google ML Kit Document Scanner and Google Play services",
        purpose:
          "Provides the document-scanning interface when you deliberately start the Scan Document tool. Google may process technical service information under its own terms and privacy policy.",
        privacyPolicyUrl: "https://policies.google.com/privacy",
      },
    ],
    dataSharing: [
      "ProperPdf does not sell your documents, images, signatures, or recent-file information.",
      "The document tools described in this policy do not automatically upload selected files to an Appnitive server.",
      "Information needed for document scanning may be processed by the Google service identified above when you use that feature.",
      "A document or image is shared only when you choose a system sharing, export, save, or open-with destination.",
      "Information may be disclosed if required by applicable law or a valid legal process.",
    ],
    dataRetention: [
      "Source documents and images remain in their original device or provider locations unless you delete or change them using the relevant device, storage-provider, or file-management controls.",
      "Generated files remain in the output location you select until you delete them. ProperPdf may also keep device-local copies of recent saved outputs so they can be reopened from the app.",
      "Clearing the recent-files list removes its local metadata and locally retained output copies, but does not necessarily delete files saved to other locations you selected.",
      "Clearing app storage or uninstalling the app generally removes app-local data, subject to Android and account backup settings that may retain or restore some information.",
      "Google may retain service information according to its own policies when the document scanner is used.",
    ],
    security: [
      "ProperPdf relies on Android's scoped document access, application storage, and content-sharing controls and limits file processing to the workflows described in this policy.",
      "Password protection can help restrict access to a PDF, but users remain responsible for safeguarding passwords, source files, outputs, and sharing destinations.",
      "No electronic storage or processing method is completely secure, so absolute security cannot be guaranteed.",
    ],
    childrenPrivacy:
      "ProperPdf is not directed to children under 13. If you are a parent or guardian and believe a child has provided information through the app, contact us so we can review the situation and take appropriate action.",
    userRights: [
      "Choose which documents, images, scans, folders, and output destinations ProperPdf may access through Android's system workflows.",
      "Cancel a picker or scanner workflow without providing a document to the app.",
      "Review, move, share, or delete generated files using the app and available device or storage-provider controls.",
      "Clear recent-file information and local app data using available app or Android settings.",
      "Contact us with questions or requests concerning this policy.",
    ],
    policyChanges:
      "We may update this policy when ProperPdf's document tools, permissions, service providers, or legal obligations change. The revised policy will be posted at this URL with an updated date. Material changes may also be communicated in the app when appropriate.",
    contactEmail: siteConfig.privacyEmail,
  },
  {
    slug: "pictionary",
    appName: "Pictionary",
    summary: "How Pictionary handles anonymous sign-in, player names, multiplayer rooms, drawings, guesses, scores, and presence.",
    developerName: siteConfig.companyName,
    effectiveDate: "July 29, 2026",
    lastUpdated: "July 29, 2026",
    introduction:
      "This Privacy Policy explains how Pictionary processes information to create and synchronize private multiplayer drawing-and-guessing rooms. The app uses an anonymous account identifier and cloud database services so invited players can see the same room, drawings, guesses, scores, and game status in real time.",
    dataCollected: [
      {
        title: "Anonymous account identifier",
        description:
          "The app signs the device in anonymously through Firebase Authentication and receives a unique identifier used to associate the player with rooms and game actions. It does not require an email address or password for this sign-in flow.",
      },
      {
        title: "Player and room information",
        description:
          "The app processes the player name you enter or the generated default name, anonymous player and host identifiers, room code, selected game mode, online status, join time, scores, round number, round timing, and other room state needed to run a game.",
      },
      {
        title: "Drawings and game actions",
        description:
          "The app processes drawing strokes and points, colors, brush width, clear or undo events, timestamps, and the anonymous identifier of the player creating the event so drawings can be synchronized with the room.",
      },
      {
        title: "Guesses and results",
        description:
          "The app processes guess text, player name and identifier, whether a guess was correct, timestamps, scores, and round results so players can participate and see game progress.",
      },
    ],
    permissions: [
      {
        title: "Internet access",
        description:
          "Required to sign in anonymously, create or join a room, synchronize drawings and guesses, update scores and presence, and receive real-time room changes through Firebase.",
      },
      {
        title: "No camera, microphone, location, or media permission",
        description:
          "The current app manifest does not request camera, microphone, location, contacts, or device-media access for the multiplayer drawing gameplay described in this policy.",
      },
    ],
    dataUsage: [
      "Create an anonymous Firebase session for the device.",
      "Create a private game room or locate a room using the code entered by a player.",
      "Synchronize player names, presence, drawings, guesses, scores, prompts, timers, and round state among room participants.",
      "Determine correct guesses and update game progress and scores.",
      "Remove or mark room and presence information when players or hosts leave where the app's current cleanup flow applies.",
      "Maintain the reliability and security of the multiplayer service.",
    ],
    thirdPartyServices: [
      {
        name: "Google Firebase Authentication",
        purpose:
          "Creates and maintains the anonymous account identifier used for multiplayer room participation. Google processes related authentication and technical information under its own terms and privacy policy.",
        privacyPolicyUrl: "https://policies.google.com/privacy",
      },
      {
        name: "Google Firebase Realtime Database",
        purpose:
          "Stores and synchronizes temporary room, player, presence, drawing, guess, score, prompt, and round information so participants can play together in real time.",
        privacyPolicyUrl: "https://policies.google.com/privacy",
      },
    ],
    dataSharing: [
      "Player names, drawings, guesses, scores, presence, and game status are shared with other participants in the same room as part of gameplay.",
      "Firebase processes authentication, technical, and room information as the service provider used to operate multiplayer games.",
      "Pictionary does not sell player, drawing, guess, or room information.",
      "Do not enter sensitive personal information as a player name or guess, and share room codes only with people you intend to invite.",
      "Information may be disclosed if required by applicable law or a valid legal process.",
    ],
    dataRetention: [
      "Drawing events and guesses are cleared when the current game flow starts a new round or otherwise performs room cleanup.",
      "Room data is intended to be temporary. The app requests room deletion when the host ends or leaves the room, and its current host-disconnection flow is designed to remove the room; actual deletion timing can be affected by connectivity, app termination, database configuration, or provider operations.",
      "A non-host player's online status is updated when the player leaves or disconnects where the presence flow succeeds.",
      "Firebase may retain anonymous authentication and database information according to the project's configuration, backups, operational requirements, and Google's applicable policies.",
      "Clearing app data or uninstalling the app removes device-local app state but may not immediately delete information already synchronized to Firebase.",
    ],
    security: [
      "Pictionary uses anonymous Firebase Authentication and Firebase Realtime Database to operate multiplayer rooms. Access controls and database rules must be maintained to limit unauthorized room access and writes.",
      "Room codes are intended for invitation and convenience; they should not be treated as a guarantee that a room or its content is confidential.",
      "No electronic transmission, authentication, or storage method is completely secure, so absolute security cannot be guaranteed.",
    ],
    childrenPrivacy:
      "Pictionary is not directed to children under 13. If you are a parent or guardian and believe a child has provided information through the app, contact us so we can review the situation and take appropriate action.",
    userRights: [
      "Choose the player name displayed to other participants and avoid entering personal or sensitive information.",
      "Choose whether to create a room, join using a room code, submit a guess, or draw during a round.",
      "Leave a room at any time; hosts can end their room using the available app controls.",
      "Clear device-local app data through Android settings to reset local state and the locally stored anonymous session.",
      "Contact us with questions or requests concerning synchronized room information or this policy.",
    ],
    policyChanges:
      "We may update this policy when Pictionary's multiplayer features, data flows, permissions, service providers, or legal obligations change. The revised policy will be posted at this URL with an updated date. Material changes may also be communicated in the app when appropriate.",
    contactEmail: siteConfig.privacyEmail,
  },
  {
    slug: "crosswords-puzzle-english",
    appName: "Crosswords Puzzle English",
    summary:
      "How Crosswords Puzzle English handles locally stored puzzle progress, answers, hints, play times, points, and daily rewards.",
    developerName: siteConfig.companyName,
    effectiveDate: "July 31, 2026",
    lastUpdated: "July 31, 2026",
    introduction:
      "This Privacy Policy explains how Crosswords Puzzle English processes information while you solve its bundled English crossword puzzles. The current version is designed to work locally on your device without an account, advertising, analytics, cloud synchronization, or network-based gameplay. It stores gameplay progress so you can continue puzzles, use hints, earn points, and review completion progress.",
    dataCollected: [
      {
        title: "Puzzle progress and answers",
        description:
          "The app stores the puzzle identifier and difficulty, entered letters, revealed cells, selected word or grid position, solved-word count, completion status, and hint count needed to save and restore your progress.",
      },
      {
        title: "Play and completion information",
        description:
          "The app stores local timestamps and timing information such as when a puzzle was started or last played, accumulated play time, completion time, best time, and completion date when applicable.",
      },
      {
        title: "Points and daily rewards",
        description:
          "The app stores the local points balance through transaction records, including the transaction type, amount, related puzzle or word when applicable, timestamp, and description. It also stores the local calendar date on which the most recent daily reward was claimed.",
      },
    ],
    permissions: [],
    dataUsage: [
      "Save entered letters, revealed cells, hints, and selection state so an unfinished puzzle can be continued.",
      "Calculate completion progress, solved-word counts, elapsed time, completion time, and best time.",
      "Award and spend locally managed points for puzzle completions, daily rewards, and hints.",
      "Determine whether the daily reward is currently available using the device's local calendar date.",
      "Display bundled puzzles, difficulty groups, level progress, and gameplay history on the device.",
    ],
    thirdPartyServices: [],
    dataSharing: [
      "Crosswords Puzzle English does not sell locally stored gameplay information.",
      "The current app does not transmit puzzle progress, answers, timing information, points, or daily-reward information to Appnitive Technologies or a third-party service as part of its core functionality.",
      "Android backup or device-transfer services may process app data according to your device, account, and platform settings. Those platform services are controlled by their providers rather than by the app's core gameplay.",
      "Information may be disclosed if required by applicable law or a valid legal process and if it is available to us, although the current app does not ordinarily receive the locally stored gameplay records described above.",
    ],
    dataRetention: [
      "Puzzle progress, timing information, points transactions, and daily-reward information remain in the app's local database until they are removed through available app or Android controls, app storage is cleared, or the app is uninstalled.",
      "Clearing app storage or uninstalling the app generally removes device-local gameplay information, subject to Android backup and device-transfer settings that may retain or later restore some app data.",
      "Because the current backup configuration must be verified before release, the exact backup and restoration behavior can vary by Android version, device, account, and final production configuration.",
    ],
    security: [
      "Gameplay information is stored in the app's private local database and is not intentionally transmitted by the current app's core functionality.",
      "Device security, operating-system protections, backup settings, and access to the device can affect the confidentiality of locally stored information.",
      "No electronic storage method is completely secure, so absolute security cannot be guaranteed.",
    ],
    childrenPrivacy:
      "Crosswords Puzzle English is not directed to children under 13. The current app does not request an account or personal contact details. If you are a parent or guardian and have a privacy concern about a child's use of the app, contact us so we can review the situation and take appropriate action.",
    userRights: [
      "Play the bundled puzzles without creating an account or providing personal contact information.",
      "Choose whether to enter answers, use hints, claim daily rewards, or continue saved puzzles.",
      "Clear the app's local information using available app or Android storage controls.",
      "Review and manage Android backup or device-transfer settings through your device or account controls.",
      "Contact us with questions or requests concerning this policy.",
    ],
    policyChanges:
      "We may update this policy if Crosswords Puzzle English adds permissions, online services, analytics, advertising, cloud features, new data practices, or if legal obligations change. The revised policy will be posted at this URL with an updated date. Material changes may also be communicated in the app when appropriate.",
    contactEmail: siteConfig.privacyEmail,
  },
  {
    slug: "astrosage",
    appName: "AstroSage",
    summary:
      "How AstroSage handles birth details, account sync, AI and voice requests, and credit purchases.",
    developerName: siteConfig.companyName,
    effectiveDate: "November 11, 2026",
    lastUpdated: "November 11, 2026",
    introduction:
      "This Privacy Policy explains how Appnitive Technologies handles information in the AstroSage Android app (com.appnitive.astroaiapp). AstroSage calculates Vedic birth charts on your device. You can use local features as a guest. Account sign-in, birthplace search, AI features, and purchases use the online services described below.",
    dataCollected: [
      {
        title: "Birth details and charts",
        description:
          "The app uses your date of birth, time of birth if known, birthplace, birthplace coordinates, and time zone to calculate your chart. It can store these details and the calculated chart on your device. For signed-in users, the app can sync birth details to Cloud Firestore, including details entered as a guest when you move them to your account. When you use birthplace search, Google Places receives your search text and the selected place identifier to return suggestions and coordinates. Birthplace coordinates describe the place you select or enter. The app does not request Android device location access.",
      },
      {
        title: "Sign-in and account details",
        description:
          "Firebase Authentication processes email and password sign-in or Google sign-in. The account record in Cloud Firestore can include your Firebase user ID, email address, display name and profile photo URL when available, time zone, language, and account timestamps. If you use the guest AI preview, Firebase provides an anonymous user ID to identify the request and track whether the preview has been used.",
      },
      {
        title: "AI questions, readings, and voice",
        description:
          "When an AI feature runs, the app sends the content needed for that feature through our Cloudflare Worker to OpenAI. This can include your question, recent messages from the current conversation, relevant chart facts, or summaries and scores for a compatibility reading. Daily horoscope generation can send chart and transit summaries while the app is in the background. If you record a voice question, the recording is sent for transcription. The resulting text can be used to generate an answer, and answer text can be sent to create audio playback.",
      },
      {
        title: "Compatibility, preferences, and saved activity",
        description:
          "The app can store a partner's birth details, compatibility results, daily readings, reports, bookmarks, preferences, and app activity such as streaks and feature usage on your device. Compatibility chart summaries and scores are sent to the AI service when you request an AI interpretation. Only enter another person's birth details if you have their permission or authority to do so.",
      },
      {
        title: "Purchases and AI usage limits",
        description:
          "Google Play Billing processes one-time credit purchases. AstroSage receives purchase information, including the product and purchase token, to grant credits and prevent duplicate grants. Cloud Firestore stores account credit balances and processed purchase tokens. The Cloudflare Worker verifies a Firebase token and keeps usage counters and guest preview records to enforce limits. The service may also process technical request information such as IP addresses and request logs to operate and troubleshoot the service.",
      },
      {
        title: "Reports, sharing, and support",
        description:
          "If you share an exported report or an invitation, Android passes the selected content to the app you choose. A report can contain birth or chart details. If you email us, we receive your email address and the information you include in your message.",
      },
    ],
    permissions: [
      {
        title: "Internet and network status",
        description:
          "Used for account sign-in and sync, birthplace lookup, AI requests, and Google Play Billing.",
      },
      {
        title: "Microphone",
        description:
          "Used when you choose to record a voice question and grant microphone access. You can use text features without granting this permission.",
      },
      {
        title: "Notifications",
        description:
          "Used to show a local reminder when a daily horoscope is ready. You can change notification permissions in Android settings.",
      },
    ],
    dataUsage: [
      "Calculate birth charts and compatibility results, restore saved information, and remember your preferences.",
      "Sign you in, verify your email, reset your password when requested, and sync birth details to your account.",
      "Find birthplaces and generate requested AI answers, readings, transcriptions, and spoken responses.",
      "Process credit purchases, maintain balances, enforce AI usage limits, prevent duplicate credit grants, and troubleshoot the service.",
      "Respond to support and privacy requests.",
    ],
    thirdPartyServices: [
      {
        name: "Google Firebase and Google Sign-In",
        purpose:
          "Authenticate users and guests, and store account profiles, synced birth details, credits, and processed purchase tokens in Cloud Firestore.",
        privacyPolicyUrl: "https://firebase.google.com/support/privacy",
      },
      {
        name: "Google Places and Google Play Billing",
        purpose:
          "Resolve birthplace search queries and selected places, and process credit purchases through Google Play.",
        privacyPolicyUrl: "https://policies.google.com/privacy",
      },
      {
        name: "Cloudflare",
        purpose:
          "Host the service that verifies Firebase tokens, enforces AI usage limits, and forwards AI and voice requests to OpenAI.",
        privacyPolicyUrl: "https://www.cloudflare.com/privacypolicy/",
      },
      {
        name: "OpenAI API",
        purpose:
          "Process the text, chart information, or voice recordings needed to generate answers, transcribe questions, and create spoken playback.",
        privacyPolicyUrl: "https://developers.openai.com/api/docs/guides/your-data",
      },
    ],
    dataSharing: [
      "We use the providers listed above for the features described in this policy. The Cloudflare Worker sends AI request content to OpenAI using the service's credentials. The worker uses the Firebase sign-in token for verification and does not forward that token to OpenAI.",
      "If you export a report, share an invitation, or email support, the recipient and the app or service you choose receive the information you share.",
      "Android backup and device transfer may copy eligible app data according to your device and account settings.",
      "We do not sell personal information. We may disclose information when required by law or to protect the rights, safety, or security of users and the service.",
    ],
    dataRetention: [
      "The app keeps active chat messages in session memory. Recordings and audio playback files may be held temporarily in the app cache. AI providers may retain request data according to their applicable service policies and settings.",
      "Saved profiles, reports, readings, compatibility records, and preferences can remain on your device until you remove them, clear the app's storage, or uninstall it. Android backups may restore eligible data, and exported or shared copies remain wherever you saved or sent them.",
      "We keep account and synced profile data while your account is active. Clearing app storage, signing out, or uninstalling does not remove records held online. To request deletion of your account and associated data, email the address below from your account email if possible. We may ask for information to verify the request. Please do not send your password.",
      "We retain purchase, quota, security, and support records as needed to process transactions, enforce usage limits, prevent abuse, respond to requests, and meet legal obligations. Any records needed for those purposes may be kept after account deletion.",
    ],
    security: [
      "The app uses HTTPS for online requests. Firebase Authentication verifies account access, and Cloud Firestore access rules restrict account records to the authenticated account owner from within the app.",
      "The Cloudflare Worker verifies Firebase tokens before accepting AI requests. Android app storage protects local data through the operating system's app isolation. Copies you export are subject to the protections of their destination.",
    ],
    childrenPrivacy:
      "If you are a parent or guardian and believe a child has provided personal information without appropriate permission, contact us using the email below so we can review your request.",
    userRights: [
      "Use local features as a guest and choose whether to sign in, use online birthplace search, or send an AI question.",
      "Manage microphone and notification permissions in Android settings. You can also manage Android backup and device-transfer settings.",
      "Update your birth details in the app or clear device-local data through Android storage settings.",
      "Email us to ask about, correct, or request deletion of your account and associated data.",
    ],
    policyChanges:
      "We will post changes to this policy on this page and update the date above. We may also provide an in-app notice when a change materially affects how we handle your information.",
    contactEmail: siteConfig.privacyEmail,
  },
  {
    slug: "noscroll",
    appName: "Noscroll - Block Reels and Shorts",
    summary:
      "How Noscroll handles accessibility access, app usage, blocking history, notifications, and Pro subscription checks.",
    developerName: siteConfig.companyName,
    effectiveDate: "December 4, 2026",
    lastUpdated: "December 4, 2026",
    introduction:
      "This Privacy Policy explains how Appnitive Technologies handles information in the Noscroll - Block Reels and Shorts Android app (com.appnitive.reelblocker). Noscroll blocks short-form video feeds such as YouTube Shorts, Instagram Reels, Facebook Reels, and Snapchat Spotlight, and can restrict the TikTok app. You can keep using the rest of each app. Screen detection and blocking happen on your device. The app has no account sign-in. It goes online only to check a Pro subscription through Google Play and our verification service.",
    dataCollected: [
      {
        title: "Screen information from selected apps",
        description:
          "When protection is on, the Accessibility service reads the active window of the social apps you select. It checks view identifiers, layout, and fixed player control labels to recognize Shorts, Reels, and Spotlight players. For TikTok it checks only whether the app is in the foreground. The app does not save player labels, messages, or credentials, and it does not upload screen content.",
      },
      {
        title: "Blocking history",
        description:
          "Each time a feature is blocked, the app saves the app's package name, the blocked feature, the matching rule, the type of intervention, and the time. This history powers Insights totals, trends, and streaks.",
      },
      {
        title: "App usage information",
        description:
          "If you grant Usage Access, the app reads Android usage events: when selected apps move to and from the foreground, and when the screen locks or wakes. It uses these timestamps to show screen time for selected apps and to apply daily limits. Usage events and calculated totals are processed in memory on your device.",
      },
      {
        title: "Settings, rules, and schedules",
        description:
          "The app saves your selected apps, consent choices, daily limits, blocking schedules, focus sessions, and preferences such as theme, alerts, and the daily summary.",
      },
      {
        title: "Subscription information",
        description:
          "If you buy or restore Noscroll Pro, Google Play Billing processes the purchase. To verify it, the app sends your purchase token, a random identifier created for your installation, a request ID, and a Google Play Integrity token to our verification service. The integrity token lets the service confirm that the request comes from a genuine copy of the app installed from Google Play. The app keeps a time-limited record of the last successful check, which includes the verified status and SHA-256 digests of purchase tokens, so Pro keeps working briefly offline. Users without a purchase do not contact the verification service except when they open the purchase or restore flow.",
      },
    ],
    permissions: [
      {
        title: "Accessibility service",
        description:
          "Used to recognize eligible short-form video players in the apps you select and cover them with a blocking screen. When you tap Go Back, the service sends Android's Back action, or returns you to the Home screen for a whole-app restriction such as TikTok. The app shows a disclosure and asks for your consent before you turn it on. You can decline and keep using the app without protection.",
      },
      {
        title: "Usage access",
        description:
          "Optional. Used to show screen time for selected apps and to apply daily limits. Blocking still works without it.",
      },
      {
        title: "Notifications",
        description:
          "Used only if you turn on protection alerts or the daily summary. Alerts tell you when blocking has stopped, for example because the Accessibility service was turned off.",
      },
      {
        title: "Run at startup",
        description:
          "Keeps the protection check and the daily summary scheduled after your device restarts.",
      },
      {
        title: "Internet and network status",
        description:
          "Used for Google Play Billing and Pro subscription verification. Screen content and blocking history are not sent online.",
      },
      {
        title: "Visibility of supported apps",
        description:
          "The app checks whether supported apps, such as YouTube, Instagram, Facebook, Snapchat, and TikTok, are installed so you can select them. It does not read a full list of the apps on your device.",
      },
    ],
    dataUsage: [
      "Recognize and block Shorts, Reels, Spotlight, and other restricted features in the apps you select.",
      "Apply your schedules, focus sessions, daily limits, and strict-mode settings.",
      "Show Insights such as blocked attempts, trends, streaks, and screen time for selected apps.",
      "Send protection alerts and a daily summary when you turn them on.",
      "Process Pro purchases, verify subscription status, and prevent misuse of subscriptions.",
    ],
    thirdPartyServices: [
      {
        name: "Google Play Billing",
        purpose:
          "Process Noscroll Pro subscription purchases, renewals, and cancellations.",
        privacyPolicyUrl: "https://policies.google.com/privacy",
      },
      {
        name: "Google Play Integrity API",
        purpose:
          "Confirm that subscription verification requests come from a genuine copy of the app installed from Google Play on a genuine Android device.",
        privacyPolicyUrl: "https://policies.google.com/privacy",
      },
    ],
    dataSharing: [
      "Screen information, blocking history, app usage, schedules, and settings stay on your device. They are not sent to Appnitive Technologies or shared with other services.",
      "Purchase tokens, the installation identifier, and Play Integrity tokens are sent only to our verification service and Google to check your subscription.",
      "The app does not display advertisements and does not include analytics or advertising SDKs.",
      "We do not sell personal information. We may disclose information when required by law or to protect the rights, safety, or security of users and the service.",
    ],
    dataRetention: [
      "Blocking history is kept on your device for 30 days, after which older records are deleted automatically. You can delete it at any time with Settings > Clear blocking history.",
      "Settings, selected apps, schedules, and limits stay on your device until you change them, clear the app's storage, or uninstall the app. Android backup is turned off for this app, so this data is not copied to your Google account backup.",
      "The verification service keeps only the subscription records it needs to verify purchases, handle renewals, refunds, and expiry, and prevent replayed requests. We keep these records only as long as needed for those purposes and to meet legal obligations.",
    ],
    security: [
      "Screen detection and blocking decisions run on your device. Local data is protected by Android app storage isolation.",
      "Subscription verification uses HTTPS and Play Integrity checks. Raw purchase tokens are held in memory on the device, and only their digests are stored.",
      "No method of electronic storage or transmission is completely secure, so absolute security cannot be guaranteed.",
    ],
    childrenPrivacy:
      "Noscroll is not directed to children under 13. If you are a parent or guardian and believe a child has provided information through the app, contact us using the email below so we can review the situation.",
    userRights: [
      "Turn the Accessibility service on or off in Android Accessibility settings at any time.",
      "Grant or revoke Usage Access and notification permission in Android settings.",
      "Choose which apps are protected, pause protection, and edit or delete schedules and limits in the app.",
      "Delete blocking history with Settings > Clear blocking history, or remove all local data by clearing app storage or uninstalling the app.",
      "Manage or cancel your Pro subscription in Google Play subscriptions.",
      "Contact us with questions or requests concerning this policy.",
    ],
    policyChanges:
      "We will post changes to this policy on this page and update the date above. We may also show an in-app notice when a change materially affects how we handle your information.",
    contactEmail: siteConfig.privacyEmail,
  },
  {
    slug: "live-mic-to-bluetooth-speaker",
    appName: "Live Mic to Bluetooth Speaker",
    summary:
      "How Live Mic to Bluetooth Speaker handles microphone audio, recordings, songs and lyrics you pick, and on-device settings.",
    developerName: siteConfig.companyName,
    effectiveDate: "December 4, 2026",
    lastUpdated: "December 4, 2026",
    introduction:
      "This Privacy Policy explains how Appnitive Technologies handles information in the Live Mic to Bluetooth Speaker Android app (com.appnitive.mictobtspeaker). The app turns your phone into a live microphone that plays through a Bluetooth, wired, or USB speaker, with voice effects, karaoke, and recordings. Everything happens on your phone. The app has no account, does not use the internet, and does not collect or share your data.",
    dataCollected: [
      {
        title: "Microphone audio",
        description:
          "When you go live, the app processes your microphone audio in real time on your phone and plays it through the speaker or headphones you choose. Audio is never uploaded, streamed over the internet, or sent to us or anyone else.",
      },
      {
        title: "Recordings",
        description:
          "Recordings and karaoke takes you make are saved in the app's private storage on your phone. They leave the app only when you choose to share them or save them to your device's Music folder.",
      },
      {
        title: "Songs and lyrics you pick",
        description:
          "Backing tracks and lyrics files are opened only through Android's file picker, and only the files you choose. The app reads them on your phone to play them and display lyrics. It does not copy them elsewhere.",
      },
      {
        title: "Settings and calibration",
        description:
          "The app stores your effect presets, preferences, the lyrics file and timing offset chosen for each song, and speaker delay measurements on your phone.",
      },
    ],
    permissions: [
      {
        title: "Microphone",
        description:
          "Used to send your voice to the speaker, to measure speaker delay when you run calibration, and to record when you tap Record.",
      },
      {
        title: "Notifications and foreground service",
        description:
          "Used to show a notification while the microphone is live, with Mute and Stop buttons, so live audio keeps working when the app is in the background.",
      },
      {
        title: "Audio settings and wake lock",
        description:
          "Used to route audio to your chosen output and keep live audio running without interruption while you use it.",
      },
      {
        title: "No Bluetooth or internet permission",
        description:
          "The app plays through a speaker that is already connected to your phone, so it does not need Bluetooth permissions. It does not request internet access.",
      },
    ],
    dataUsage: [
      "Play your microphone audio through the speaker or headphones you choose, with the effects you select.",
      "Play backing tracks and display synced lyrics for karaoke.",
      "Save, trim, rename, play, and share recordings when you choose to.",
      "Remember your settings, presets, per-song lyrics choices, and speaker delay measurements.",
    ],
    thirdPartyServices: [],
    dataSharing: [
      "The app does not send any data to Appnitive Technologies or to other services. It has no ads, analytics, or tracking SDKs.",
      "Recordings are shared only when you choose to share them, and only with the app or person you pick.",
      "If the app crashes, Android and Google Play may send anonymous crash and performance information to the developer through Google Play Console, depending on your device settings. Google handles that collection under its own privacy policy (https://policies.google.com/privacy), not the app.",
      "We do not sell personal information.",
    ],
    dataRetention: [
      "Recordings stay on your phone until you delete them in the app, clear the app's storage, or uninstall the app. Copies you shared or saved to the Music folder remain where you put them.",
      "Settings and measurements stay on your phone until you clear the app's storage or uninstall the app.",
      "If you use Android backup, your app settings may be included in your Google account backup. Recordings are not included in cloud backup. Device-to-device transfer can move recordings and settings to a new phone.",
    ],
    security: [
      "All audio processing happens on your phone. Recordings and settings are kept in the app's private storage, protected by Android app isolation.",
      "No method of electronic storage is completely secure, so absolute security cannot be guaranteed.",
    ],
    childrenPrivacy:
      "Live Mic to Bluetooth Speaker is not directed to children under 13 and does not knowingly collect information from anyone. If you are a parent or guardian with questions, contact us using the email below.",
    userRights: [
      "Allow or revoke microphone and notification permissions in Android settings at any time.",
      "Choose which songs and lyrics files the app can open.",
      "Delete recordings in the app, or remove all app data by clearing the app's storage or uninstalling the app.",
      "Manage Android backup and device-transfer settings in your device or Google account settings.",
      "Contact us with questions or requests concerning this policy.",
    ],
    policyChanges:
      "If this policy changes, the new version will be published on this page and in the app, with an updated date.",
    contactEmail: siteConfig.privacyEmail,
  },
  {
    slug: "wordfall",
    appName: "WordDrop",
    summary:
      "How WordDrop handles optional Google sign-in, coin and skin backup, leaderboard names and scores, purchases, and on-device game progress.",
    developerName: siteConfig.companyName,
    effectiveDate: "December 19, 2026",
    lastUpdated: "December 20, 2026",
    introduction:
      "This Privacy Policy explains how Appnitive Technologies handles information in the WordDrop Android game (com.appnitive.worddrop). You can play without an account, and your game progress is stored on your device. Signing in with Google is optional. It backs up your coins and skins and lets you join the online leaderboard. The app has no advertising or analytics SDKs.",
    dataCollected: [
      {
        title: "Game progress and settings",
        description:
          "The app stores your game history, words played, statistics, best scores, coins, skins, and sound, music, haptics, and bonus-word settings on your device.",
      },
      {
        title: "Google account details (optional)",
        description:
          "If you sign in with Google, Firebase Authentication receives and keeps your name, email address, profile picture link, and a user identifier. The app shows your name and email address in Settings.",
      },
      {
        title: "Coin and skin backup",
        description:
          "While you are signed in, your coin balance, owned skins, selected skins, and the time of the last update are stored in Cloud Firestore under your account.",
      },
      {
        title: "Leaderboard information",
        description:
          "If you are signed in and choose a nickname, your nickname, your best weekly and all-time scores, your user identifier, and update times are stored in Cloud Firestore. Scores are not published before you choose a nickname.",
      },
      {
        title: "Purchases",
        description:
          "Coin packs are sold through Google Play Billing. The app receives purchase details, such as the product and purchase token, and uses them on your device to add your coins once. We do not receive your card or bank details.",
      },
    ],
    permissions: [
      {
        title: "Internet and network status",
        description:
          "Used for Google sign-in, coin and skin backup, the leaderboard, and Google Play purchases.",
      },
      {
        title: "Google Play Billing",
        description: "Used to show and sell coin packs.",
      },
      {
        title: "Vibration",
        description: "Used for haptic feedback, which you can turn off in Settings.",
      },
    ],
    dataUsage: [
      "Run the game and save your progress, statistics, and settings.",
      "Sign you in when you ask to, and keep your coins and skins across phones and reinstalls.",
      "Show weekly and all-time leaderboard rankings.",
      "Deliver the coin packs you buy.",
      "Respond to support, privacy, and deletion requests.",
    ],
    thirdPartyServices: [
      {
        name: "Google Sign-In, Firebase Authentication, and Cloud Firestore",
        purpose:
          "Sign you in and store your account, coin and skin backup, leaderboard nickname, and scores. Google may also process technical information such as IP addresses to operate these services.",
        privacyPolicyUrl: "https://firebase.google.com/support/privacy",
      },
      {
        name: "Google Play Billing",
        purpose: "Process coin pack purchases.",
        privacyPolicyUrl: "https://policies.google.com/privacy",
      },
    ],
    dataSharing: [
      "Your leaderboard nickname and scores are visible to other signed-in players. Choose a nickname that does not contain personal information.",
      "Your email address and Google account name are not shown on the leaderboard.",
      "Google processes information for the services listed above.",
      "We do not sell personal information. We may disclose information when required by law or to protect the rights, safety, or security of users and the service.",
    ],
    dataRetention: [
      "Account, backup, and leaderboard records are kept until you delete your account or ask us to delete them. Signing out does not delete them.",
      "To delete your account, online backup, and leaderboard scores, open Settings and choose Delete Account. You can also email us at the address below from your account email.",
      "Deleting your account does not remove the coins, skins, and progress stored on your phone. Clear the app's storage or uninstall the app to remove them.",
      "Android backup and device transfer may copy app data to your Google account or a new phone, depending on your device settings.",
    ],
    security: [
      "Online data is sent over encrypted connections, and database access rules limit changes to your records to your own signed-in account.",
      "No method of electronic storage or transmission is completely secure, so absolute security cannot be guaranteed.",
    ],
    childrenPrivacy:
      "WordDrop is not directed to children under 13. If you are a parent or guardian and believe a child has provided information through the app, contact us using the email below so we can review the situation.",
    userRights: [
      "Play without signing in.",
      "Change your leaderboard nickname, sign out, or delete your account in the app.",
      "Clear local data through Android settings and manage Android backup in your device or Google account settings.",
      "Contact us to ask about, correct, or request deletion of your information.",
    ],
    policyChanges:
      "We will post changes to this policy on this page and update the date above. We may also provide an in-app notice when a change materially affects how we handle your information.",
    contactEmail: siteConfig.privacyEmail,
  },
  {
    slug: "dynamic-notch",
    appName: "Dynamic Notch",
    summary:
      "How Dynamic Notch handles notification and accessibility access, favourite contacts, weather location, sports scores, analytics, and crash reports.",
    developerName: siteConfig.companyName,
    effectiveDate: "December 19, 2026",
    lastUpdated: "December 19, 2026",
    introduction:
      "This Privacy Policy explains how Appnitive Technologies handles information in the Dynamic Notch Android app (com.appnitive.dynamicnotch). The app draws an interactive pill around your front camera that shows notifications, calls, media, charging, and other live activities. Notification content and contacts are handled on your phone and are not sent to us. The app has no account and no advertisements. It does send anonymous usage analytics and crash reports, and its optional weather and sports features use online services.",
    dataCollected: [
      {
        title: "Notification, call, and media information",
        description:
          "If you grant notification access, the app reads information needed to show calls, media playback, notifications, timers, and progress, such as the app, title, caller name, images, and action buttons. Message text is read only when message preview is on, or to find a verification code in a new message from your default SMS app. This content is processed on your phone, is not logged, and is not sent to us. A verification code is held in memory only while shown and is copied to the clipboard only when you tap Copy. A reply you type is passed to the app that posted the notification and is not stored.",
      },
      {
        title: "Foreground app",
        description:
          "If you turn on the Accessibility service, it receives the package name of the app in front so your hide rules work. It cannot read screen content or what you type. The package name is not logged or stored.",
      },
      {
        title: "Installed apps and your choices",
        description:
          "The app lists apps that appear in your launcher so you can choose shortcuts and which apps the pill shows or ignores. Your choices and other settings are stored on your phone.",
      },
      {
        title: "Favourite contacts and pictures you choose",
        description:
          "If you add a favourite contact, the app copies that contact's name, number, and photo from the system contact picker into its private storage. It cannot read the rest of your contacts. Pictures you choose for your devices are also copied into private storage.",
      },
      {
        title: "Device status",
        description:
          "The app reads information such as battery and charging state, connected headphones and their battery level, volume, and other system states so it can show them on the pill.",
      },
      {
        title: "Weather location (optional)",
        description:
          "Weather is off until you set it up. You can search for a city or tap Use my location, which reads your approximate location while the app's own screen is open, never in the background. City searches, and the coordinates from Use my location, are passed to your device's geocoding service to find the place name. The app stores the place with its position rounded to about 10 km and sends only that rounded position to the weather provider.",
      },
      {
        title: "Sports selections (optional)",
        description:
          "When you use sports, the app requests match lists and the matches you follow from the sports provider. The request includes the sport, date, and match, and the provider sees your IP address.",
      },
      {
        title: "Analytics and crash reports",
        description:
          "Firebase Analytics records how features are used, such as setup steps, permission results, taps, gestures, and the type of activity shown, along with device and app information and an app-instance identifier. Firebase Crashlytics records crash and error reports with device information and an installation identifier. These never include notification text, caller names, contacts, or your app list. The advertising ID is not collected.",
      },
    ],
    permissions: [
      {
        title: "Accessibility service",
        description:
          "Used to draw the pill over the status bar and to learn which app is in front. When you ask with a gesture or button, it can also open the notification shade, lock the screen, or take a screenshot. Data from this service is not collected or shared.",
      },
      {
        title: "Notification access",
        description:
          "Used to show calls, media, notifications, verification codes, and live progress on the pill, and to run the notification actions you tap.",
      },
      {
        title: "Display over other apps and foreground service",
        description:
          "Used to show the pill in limited mode when the Accessibility service is off.",
      },
      {
        title: "Notifications",
        description:
          "Used to tell you when the pill stops working or a permission is turned off.",
      },
      {
        title: "Bluetooth",
        description:
          "Used to show connected headphones and their battery level.",
      },
      {
        title: "Approximate location",
        description:
          "Optional. Used only for Use my location in weather.",
      },
      {
        title: "Do Not Disturb access and Modify system settings",
        description:
          "Optional. Used only for the Do Not Disturb, rotation, and brightness controls you add to the quick panel.",
      },
      {
        title: "Internet, run at startup, and vibration",
        description:
          "Used for weather, sports, analytics, and crash reports, to check the pill after your phone restarts, and for optional charging vibration.",
      },
    ],
    dataUsage: [
      "Show live activities, controls, and shortcuts on the pill in the way you configure.",
      "Show weather for your chosen place and scores for the matches you follow.",
      "Understand which features are used, find crashes, and improve reliability.",
      "Respond to support and privacy requests.",
    ],
    thirdPartyServices: [
      {
        name: "Firebase Analytics and Crashlytics (Google)",
        purpose: "Measure feature use and report crashes and errors.",
        privacyPolicyUrl: "https://firebase.google.com/support/privacy",
      },
      {
        name: "MET Norway",
        purpose:
          "Provide weather forecasts. It receives the rounded position of your chosen place and your IP address.",
        privacyPolicyUrl: "https://www.met.no/en/About-us/privacy",
      },
      {
        name: "SportScore",
        purpose:
          "Provide match lists and scores. It receives your sports requests and IP address.",
        privacyPolicyUrl: "https://sportscore.com",
      },
      {
        name: "Android geocoding service (typically Google)",
        purpose:
          "Turn a city search or your approximate location into a place name.",
        privacyPolicyUrl: "https://policies.google.com/privacy",
      },
    ],
    dataSharing: [
      "Notification content, verification codes, contacts, and your app choices are not sent to Appnitive Technologies or to the providers listed above.",
      "The providers listed above receive only the information described for their features.",
      "If you share or copy something, such as a diagnostics report or a verification code, the destination you choose receives it.",
      "We do not sell personal information. We may disclose information when required by law or to protect the rights, safety, or security of users and the service.",
    ],
    dataRetention: [
      "Settings, favourite contacts, and pictures stay on your phone until you remove them, use Delete my data, clear the app's storage, or uninstall the app.",
      "Delete my data erases settings, weather data, favourite contacts, and pictures, resets the analytics identifier, and discards unsent crash reports. It does not erase reports and analytics already sent.",
      "Android backup and device transfer may copy app data, including settings, favourite contacts, and pictures, depending on your device settings.",
      "Analytics and crash data are retained by Firebase according to its retention settings and policies. Weather and sports providers may keep request logs under their own policies.",
    ],
    security: [
      "Online requests use HTTPS. Local data is kept in the app's private storage, protected by Android app isolation.",
      "No method of electronic storage or transmission is completely secure, so absolute security cannot be guaranteed.",
    ],
    childrenPrivacy:
      "Dynamic Notch is not directed to children under 13. If you are a parent or guardian and believe a child has provided information through the app, contact us using the email below so we can review the situation.",
    userRights: [
      "Turn Accessibility, notification access, location, and other permissions on or off in Android settings at any time.",
      "Keep weather and sports off, or leave message preview off.",
      "Remove favourite contacts and pictures, or use Delete my data in the app.",
      "Manage Android backup and device-transfer settings in your device or Google account settings.",
      "Contact us with questions or requests concerning your information or this policy.",
    ],
    policyChanges:
      "We will post changes to this policy on this page and update the date above, including before adding purchases or advertising. We may also provide an in-app notice when a change materially affects how we handle your information.",
    contactEmail: siteConfig.privacyEmail,
  },
  {
    slug: "sharpcaption",
    appName: "SharpCaption",
    platform: "web",
    summary:
      "How SharpCaption handles your videos, captions, speech model downloads, and the data it keeps in your browser.",
    developerName: siteConfig.companyName,
    effectiveDate: "December 28, 2026",
    lastUpdated: "December 28, 2026",
    introduction:
      "This Privacy Policy explains how Appnitive Technologies handles information in SharpCaption (sharpcaption.pages.dev), a website that generates captions for your videos automatically. Your browser does the work: it listens to the speech, writes the captions, and makes the finished video. Your video is not uploaded. SharpCaption has no accounts, cookies, analytics, or advertising.",
    dataCollected: [
      {
        title: "Videos, audio, and captions",
        description:
          "The video you choose, its sound, your captions, and your file names are processed in your browser. We never receive them. Your original video and captions are held in memory and are gone when you close the page.",
      },
      {
        title: "Your last exported video",
        description:
          "It is kept in browser storage that only SharpCaption on your device can open. It is removed when you change the captions, export again, open another video, or leave the site. After you click Download, it is kept for up to three more minutes so the download can finish. If your browser closes before it can be removed, that happens the next time you open the site.",
      },
      {
        title: "Logo and preferences",
        description:
          "If you add your name or logo, it is saved in your browser with its settings so you do not have to set it up again. Your choice to hide the tips is also saved there. Neither is sent to us.",
      },
      {
        title: "Technical request information",
        description:
          "As with any website, the hosting provider and the speech model provider see your IP address, your browser type, and which files were requested. Nothing from your video is included.",
      },
    ],
    permissions: [],
    dataUsage: [
      "Generate captions from the speech in the video you choose.",
      "Let you edit and style the captions and export the finished video.",
      "Remember your logo and tip preference in your browser.",
      "Deliver the website and speech models, and keep them on your device so they do not need to be downloaded again.",
      "Respond to support and privacy requests.",
    ],
    thirdPartyServices: [
      {
        name: "Cloudflare Pages",
        purpose:
          "Hosts the website. It receives your IP address, browser type, and the files requested, and may keep these in its logs for a time.",
        privacyPolicyUrl: "https://www.cloudflare.com/privacypolicy/",
      },
      {
        name: "Hugging Face",
        purpose:
          "Provides the speech models your browser downloads to make captions. It receives your IP address, browser type, and which model was requested. It does not receive anything from your video.",
        privacyPolicyUrl: "https://huggingface.co/privacy",
      },
    ],
    dataSharing: [
      "Your videos, audio, captions, and file names are not sent to Appnitive Technologies or to anyone else.",
      "The providers listed above receive only the technical request information needed to deliver their files.",
      "A finished video leaves your device only if you share or upload it yourself after downloading it.",
      "We do not sell personal information. We may disclose information when required by law or to protect the rights, safety, or security of users and the service.",
    ],
    dataRetention: [
      "The website and speech models stay in your browser so they do not need to be downloaded again.",
      "Your last exported video is kept only temporarily, as described above. Your logo and tip preference stay until you remove them or clear the site's data.",
      "Clearing SharpCaption's site data in your browser settings removes the models, any stored export, your logo, and your tip preference.",
      "Cloudflare and Hugging Face may keep request logs according to their own policies.",
    ],
    security: [
      "The website is served over HTTPS and tells your browser to block connections to any host other than the site itself and the speech model download servers.",
      "No method of electronic storage or transmission is completely secure, so absolute security cannot be guaranteed.",
    ],
    childrenPrivacy:
      "SharpCaption is not directed to children under 13. If you are a parent or guardian and have a privacy concern about a child's use of the website, contact us using the email below so we can review the situation.",
    userRights: [
      "Use SharpCaption without creating an account or giving us personal details.",
      "Choose which videos and logo to open.",
      "Remove everything SharpCaption keeps by clearing its site data in your browser settings.",
      "Contact us with questions or requests concerning this policy.",
    ],
    policyChanges:
      "We will post changes to this policy on this page and update the date above.",
    contactEmail: siteConfig.privacyEmail,
  },
  {
    slug: "downhill-rush",
    appName: "Downhill Rush",
    summary:
      "How Downhill Rush handles game progress, coins, upgrades, settings, and vibration on your device.",
    developerName: siteConfig.companyName,
    effectiveDate: "December 28, 2026",
    lastUpdated: "December 28, 2026",
    introduction:
      "This Privacy Policy explains how Appnitive Technologies handles information in the Downhill Rush Android game (com.endlessdownhill.game), a downhill mountain bike racing game. The game is played offline. It has no accounts, advertising, analytics, or in-app purchases with real money, and it does not send your information to us or anyone else.",
    dataCollected: [
      {
        title: "Game progress",
        description:
          "The game stores your race results, stars, points, records, and the mountain you last raced on your device.",
      },
      {
        title: "Coins, upgrades, and looks",
        description:
          "Coins earned by racing, and the bikes, upgrades, and looks you unlock with them, are stored on your device.",
      },
      {
        title: "Settings",
        description:
          "Sound, graphics, pedalling, steering, and button size choices are stored on your device.",
      },
    ],
    permissions: [
      {
        title: "Vibration",
        description: "Used for vibration feedback during the game.",
      },
    ],
    dataUsage: [
      "Run the game and save your progress between sessions.",
      "Keep track of your coins, unlocks, and stars.",
      "Apply your settings.",
      "Respond to support and privacy requests.",
    ],
    thirdPartyServices: [],
    dataSharing: [
      "Game progress and settings stay on your device. They are not sent to Appnitive Technologies or shared with other services.",
      "If you install the game from Google Play, Google may collect information such as installs and crash reports under its own privacy policy, depending on your device settings.",
      "We do not sell personal information.",
    ],
    dataRetention: [
      "Progress and settings stay on your device until you clear the game's storage or uninstall it.",
      "We hold no copy of your game data, so removing it from your device deletes it. A device-to-device transfer may copy it to a new phone, depending on your device settings.",
    ],
    security: [
      "Game data is kept in the game's private storage, protected by Android app isolation.",
      "No method of electronic storage is completely secure, so absolute security cannot be guaranteed.",
    ],
    childrenPrivacy:
      "Downhill Rush is not directed to children under 13 and does not ask for personal information. If you are a parent or guardian with a privacy concern, contact us using the email below so we can review the situation.",
    userRights: [
      "Play without creating an account or giving us personal details.",
      "Delete all game data by clearing the game's storage in Android settings or uninstalling the game.",
      "Contact us with questions or requests concerning this policy.",
    ],
    policyChanges:
      "We will post changes to this policy on this page and update the date above, including before adding online play, purchases, advertising, or analytics.",
    contactEmail: siteConfig.privacyEmail,
  },
  {
    slug: "battery-charging-animations",
    appName: "Battery Charging Animations",
    summary:
      "How Battery Charging Animations handles battery status, photos you pick, your designs and settings, and the Android access it asks for.",
    developerName: siteConfig.companyName,
    effectiveDate: "December 30, 2026",
    lastUpdated: "December 30, 2026",
    introduction:
      "This Privacy Policy explains how Appnitive Technologies handles information in the Battery Charging Animations Android app (com.appnitive.charginganimation). The app shows a full-screen animation when you connect a charger. It works on your device. It has no accounts, advertising, analytics, or internet permission, and it does not send your information to us.",
    dataCollected: [
      {
        title: "Battery and charging status",
        description:
          "The app reads information such as battery level, charging state and type, temperature, voltage, and current to show the charging screen. It remembers a small calibration value so power readings are correct on your phone.",
      },
      {
        title: "Photos you pick (optional)",
        description:
          "If you add a photo to a design, you choose it in Android's photo picker and the app copies that photo into its private storage. The app cannot see the rest of your photos.",
      },
      {
        title: "What your phone is doing",
        description:
          "To avoid covering something important, the app checks the time, whether the screen is locked or turned sideways, whether a call, alarm, game sound, or camera is active, and whether Android Auto or car mode is on. It does not record calls or audio and does not use your camera.",
      },
      {
        title: "Designs, settings, and plug-in history",
        description:
          "The app stores your designs and settings on your device. It also keeps a list of up to 200 recent plug-ins (time, whether the phone was locked, and how quickly the charging screen appeared) and the reason the latest one did not play, to check that the screen is working.",
      },
    ],
    permissions: [
      {
        title: "Display over other apps",
        description:
          "Used to open the charging screen while you are using another app.",
      },
      {
        title: "Foreground service and notifications",
        description:
          "Used to wait for the charger while the charging screen is turned on, with an ongoing notification. Turning the feature off stops the service.",
      },
      {
        title: "Run at startup",
        description:
          "Keeps the charging screen working after your phone restarts or the app is updated.",
      },
      {
        title: "Unrestricted battery use and autostart (optional)",
        description:
          "The app may ask you to change these settings on your phone so plug-ins are not missed. You can leave them unchanged.",
      },
    ],
    dataUsage: [
      "Show the charging screen with your chosen design and battery details.",
      "Decide when the charging screen should stay closed, such as during a call or quiet hours.",
      "Save your designs, photos, and settings.",
      "Offer app updates through Google Play.",
      "Respond to support and privacy requests.",
    ],
    thirdPartyServices: [
      {
        name: "Google Play in-app updates",
        purpose:
          "Checks for a newer version of the app and downloads it when you accept. This is handled by the Google Play app on your device, and Google may process technical information under its own privacy policy.",
        privacyPolicyUrl: "https://policies.google.com/privacy",
      },
    ],
    dataSharing: [
      "Your photos, designs, settings, and plug-in history stay on your device. They are not sent to Appnitive Technologies or shared with other services.",
      "If you install the app from Google Play, Google may collect information such as installs and crash reports under its own privacy policy, depending on your device settings.",
      "We do not sell personal information.",
    ],
    dataRetention: [
      "Designs and settings stay on your device until you change or remove them, clear the app's storage, or uninstall the app.",
      "The app's copy of a photo that no design uses is deleted later, when you open the app. Your original photo is not changed or deleted.",
      "Only the most recent 200 plug-ins are kept.",
      "Android cloud backup is turned off for this app. A device-to-device transfer may copy app data to a new phone, depending on your device.",
    ],
    security: [
      "App data is kept in private storage, protected by Android app isolation. Settings, designs, and plug-in history are readable by the app before the first unlock after a restart, so the charging screen can work. Your photos stay locked until then.",
      "No method of electronic storage is completely secure, so absolute security cannot be guaranteed.",
    ],
    childrenPrivacy:
      "Battery Charging Animations is not directed to children under 13 and does not ask for personal information. If you are a parent or guardian with a privacy concern, contact us using the email below so we can review the situation.",
    userRights: [
      "Turn the charging screen off in the app at any time.",
      "Grant or revoke display over other apps and notification access in Android settings.",
      "Choose whether to add a photo, and remove photos or saved designs in the app.",
      "Delete all app data by clearing the app's storage in Android settings or uninstalling the app.",
      "Contact us with questions or requests concerning this policy.",
    ],
    policyChanges:
      "We will post changes to this policy on this page and update the date above, including before adding purchases, advertising, or analytics.",
    contactEmail: siteConfig.privacyEmail,
  },
] as const satisfies readonly PrivacyPolicyConfig[];

export function isValidPrivacyPolicy(
  policy: PrivacyPolicyConfig,
): boolean {
  return Boolean(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(policy.slug) &&
      policy.appName.trim() &&
      policy.summary.trim() &&
      policy.introduction.trim() &&
      policy.dataCollected.length &&
      policy.contactEmail.trim(),
  );
}

export const validPrivacyPolicies: readonly PrivacyPolicyConfig[] =
  privacyPolicies.filter(isValidPrivacyPolicy);

export function getPrivacyPolicy(
  slug: string,
): PrivacyPolicyConfig | undefined {
  return validPrivacyPolicies.find((policy) => policy.slug === slug);
}

export function getEnabledThirdPartyServices(
  policy: PrivacyPolicyConfig,
): readonly ThirdPartyService[] {
  return policy.thirdPartyServices.filter((service) => service.enabled !== false);
}
