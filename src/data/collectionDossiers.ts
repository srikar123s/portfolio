import type { Project } from "../types/project"

type Dossier = Pick<Project, "subtitle" | "badge" | "problem" | "solution" | "architecture" | "contribution" | "implementation" | "evaluation" | "challenges" | "evidenceLinks">

// The linked source files and revisions are recorded in docs/phase-7d/PROJECT_PARITY.md.

export const collectionDossiers: Record<string, Dossier> = {
  "crop-connect-v1": {
    subtitle: "Farm commerce, weather and advisory integrations",

    badge: "Full-stack project",

    problem:
      "An agricultural input store needs a catalog and checkout, while growers often look elsewhere for weather and crop information.",

    solution:
      "The React frontend puts seeds, fertilizers and tools alongside weather and advisory screens. An Express service exposes products, user and order routes backed by MongoDB.",

    architecture: {
      summary:
        "React catalog and cart → Express routes → MongoDB and optional services",

      steps: [
        {
          name: "Browse and select",

          detail:
            "React renders category pages, product details and a shared cart.",
        },

        {
          name: "Review checkout",

          detail:
            "Checkout collects address and payment choices and submits an order to the Express backend.",
        },

        {
          name: "Add crop context",

          detail:
            "Separate views and services cover weather, leaf-image checking, crop questions and WhatsApp order messages.",
        },
      ],
    },

    contribution:
      "I worked on the React storefront in a shared repository. The linked commit shows my change to the home component. The application uses Express and MongoDB for accounts, products and orders.",

    implementation:
      "The repository has separate frontend and backend packages, route modules for catalog, accounts and orders, and a Python advisory service.",

    evaluation:
      "The public frontend entry and source repository responded in the link audit. Checkout completion and third-party service responses were outside the link check.",

    challenges:
      "Integrations depend on separately configured services. Billing reliability, delivery time and commercial use remain unverified.",

    evidenceLinks: [
      {
        path: "https://github.com/srikar123s/crop-connect-v1/commit/f62f9f39ceb469f77965a32bfb7ba7ac2bf70407",

        label: "My React home component change",
      },

      {
        path: "https://raw.githubusercontent.com/srikar123s/crop-connect-v1/2bc934d1487eeeb64cc7f3e559344e5b789355bd/docs/screenshots/01-home-hero.png",
        label: "Storefront screenshot from a later revision",
      },

      {
        path: "https://github.com/srikar123s/crop-connect-v1/tree/main/crop-connect-fe/src/components",

        label: "Frontend components",
      },

      {
        path: "https://github.com/srikar123s/crop-connect-v1/tree/main/crop-connect-be/routes",

        label: "Express routes",
      },
    ],
  },

  "smart-heal": {
    subtitle: "A symptom-text classification and chat prototype",

    badge: "Academic ML prototype",

    problem:
      "The project explores how a model can accept a free-text symptom description and expose its ranked classification output for review.",

    solution:
      "A Streamlit interface presents a local PyTorch text classifier and a separate chat interface backed by Groq.",

    architecture: {
      summary:
        "Symptom text → text cleaning and tokenization → Transformer classification",

      steps: [
        {
          name: "Prepare input",

          detail:
            "The classifier applies text cleaning, lemmatization and the saved tokenizer.",
        },

        {
          name: "Show class rankings",

          detail:
            "The app runs Transformer inference and displays up to three scores from the model.",
        },

        {
          name: "Separate the conversation",

          detail:
            "The chat panel sends its own requests to Groq when configured.",
        },
      ],
    },

    contribution:
      "My source history records changes to the project and its Streamlit workflow. Model training authorship and clinical evaluation were outside the verified record.",

    implementation:
      "`app.py` defines the Transformer, preprocessing and the two interface panels, and loads saved model artifacts.",

    evaluation:
      "Source review confirmed that the interface ranks model classes. Clinical accuracy and confidence calibration are unverified. The older Streamlit URL redirects to sign-in.",

    challenges:
      "This is an academic prototype. Model scores express the classifier’s output and have no established clinical interpretation.",

    evidenceLinks: [
      {
        path: "https://github.com/srikar123s/Smart-Heal/blob/dev/app.py",

        label: "Classifier and Streamlit source",
      },
    ],
  },

  "crop-yield-predictor": {
    subtitle: "TabNet inference for tabular yield estimates",

    badge: "Machine learning prototype",

    problem:
      "A saved regression model is hard to inspect unless users can enter the same kinds of features used at inference time.",

    solution:
      "Streamlit lets users select crop, season and state, enter agricultural inputs and see the result of a saved TabNet regression model.",

    architecture: {
      summary:
        "Form inputs → encoders and derived features → saved TabNet model → inverse target scaling",

      steps: [
        {
          name: "Collect inputs",

          detail:
            "The form accepts inputs such as area, production, rainfall, fertilizer and pesticide use.",
        },

        {
          name: "Reproduce preprocessing",

          detail:
            "Label encoders, derived per-area features and a saved scaler prepare a row for inference.",
        },

        {
          name: "Display the estimate",

          detail:
            "The app reverses the saved target scale and presents the model output in its result panel.",
        },
      ],
    },

    contribution:
      "My repository history records changes to the inference app and its technical documentation.",

    implementation:
      "The checked-in app uses pandas, PyTorch TabNet and saved artifacts for model inference and preprocessing.",

    evaluation:
      "The app and model artifacts were verified in source. No verified training manifest, held-out results or publication record supports the original dossier’s metrics. The former Streamlit link redirects to sign-in.",

    challenges:
      "The form requires production as an input. Its use as a pre-harvest forecast and performance on unseen regions or seasons remain unverified.",

    evidenceLinks: [
      {
        path: "https://github.com/srikar123s/Crop-Yield-Predictor/blob/main/app.py",

        label: "Inference and feature preparation",
      },
    ],
  },

  "anonymous-ephemeral-chat": {
    subtitle: "Direct peer messaging with temporary session state",

    badge: "Networking prototype",

    problem:
      "The project explores text messaging between two peers without relying on a centrally stored conversation history.",

    solution:
      "A Python peer node provides direct TCP messaging, protected message payloads and an in-process conversation lifecycle.",

    architecture: {
      summary:
        "CLI or Tkinter → Python peer node → direct connection and session state",

      steps: [
        {
          name: "Open a peer session",

          detail:
            "A peer node establishes a direct connection and derives temporary session material.",
        },

        {
          name: "Exchange messages",

          detail:
            "The implementation uses ECDH, HKDF and AES-GCM. The CLI and Tkinter interfaces use the same peer node.",
        },

        {
          name: "Close the session",

          detail:
            "Application cleanup closes connections and clears in-process collections.",
        },
      ],
    },

    contribution:
      "My repository history records the Python project and its technical documentation.",

    implementation:
      "The public source contains the core node, desktop GUI and separate connectivity and cryptography tests.",

    evaluation:
      "The Python project matches the maintained source. The differently named Node project in the old README is unavailable. This phase reviewed source and links.",

    challenges:
      "Peer identity, metadata privacy and what remains outside application memory depend on the environment. No independent security audit was identified.",

    evidenceLinks: [
      {
        path: "https://github.com/srikar123s/anonymous_ephemeral_chat/tree/main/src",

        label: "Peer node and desktop GUI",
      },
    ],
  },

  "lossless-image-compression": {
    subtitle: "Predictive RGB coding and reversible reconstruction",

    badge: "Compression research prototype",

    problem:
      "Nearby pixels often share information. A predictor and context-specific entropy coding can represent the remaining differences more compactly.",

    solution:
      "CAP-RC+++ experiments with a YCoCg transform, gradient-aware prediction and per-context range coding in Streamlit.",

    architecture: {
      summary:
        "Prepared RGB → YCoCg transform → predicted residuals → range coding → reconstruction",

      steps: [
        {
          name: "Prepare the image",

          detail:
            "The app converts uploads to RGB and downsizes inputs above its processing threshold.",
        },

        {
          name: "Encode residuals",

          detail:
            "Neighbouring pixels inform prediction. Local gradients select contexts for range encoding.",
        },

        {
          name: "Reconstruct and compare",

          detail:
            "The app decodes the stream, reverses the transform and shows the prepared source and reconstructed image.",
        },
      ],
    },

    contribution:
      "My repository history records the codec prototype and its technical documentation.",

    implementation:
      "The range encoder, decoder, transforms and batch UI are in `app.py`. The preserved artifact is the reviewed CAP-RC+++ version.",

    evaluation:
      "Source confirms that the dashboard compares a round trip against the prepared RGB image. No reviewed benchmark or publication supports the earlier comparisons to format baselines. The older Streamlit URL redirects to sign-in.",

    challenges:
      "Round-trip losslessness is scoped to the prepared RGB input. Resizing, alpha conversion and original file metadata are outside that claim.",

    evidenceLinks: [
      {
        path: "https://github.com/srikar123s/Lossless-Image-Compression/blob/main/app.py",

        label: "Range coder and round-trip workflow",
      },
    ],
  },

  "webstore-ar-vr": {
    subtitle: "A 3D storefront with single- and multi-product AR",

    badge: "WebXR prototype",

    problem:
      "A product image gives limited information about how a piece of furniture looks from different angles or in a room.",

    solution:
      "The React catalog links product, wishlist and cart workflows to a 3D viewer and a separate multi-product WebXR scene.",

    architecture: {
      summary:
        "React catalog → model viewer or Three.js WebXR → Express storefront routes",

      steps: [
        {
          name: "Browse and inspect",

          detail:
            "The catalog links model assets to product details and interactive 3D viewers.",
        },

        {
          name: "Preview in AR",

          detail:
            "The repository contains single-object placement and a Three.js scene for multiple items.",
        },

        {
          name: "Continue the store flow",

          detail:
            "Cart, wishlist and checkout are built alongside Express account and order operations.",
        },
      ],
    },

    contribution:
      "My repository history records implementation and refactoring in this project.",

    implementation:
      "The source separates the React storefront, product viewer, multi-product AR components and WebXR page. Bundled GLB models remain in the source project.",

    evaluation:
      "The source confirms both viewer paths and the store interfaces. No hosted demo or device compatibility matrix was verified.",

    challenges:
      "AR availability depends on browser, device and model support. The portfolio does not require WebGL to read this case study.",

    evidenceLinks: [
      {
        path: "https://github.com/srikar123s/webstore/tree/8e21fce7c8e520cc14947537f503b734a7e3be5c/main/WebXR",

        label: "WebXR viewer source",
      },

      {
        path: "https://github.com/srikar123s/webstore/tree/8e21fce7c8e520cc14947537f503b734a7e3be5c/main/src/components",

        label: "React storefront components",
      },
    ],
  },

  studymate: {
    subtitle: "Study planning from syllabus input through progress tracking",

    badge: "Full-stack planning prototype",

    problem:
      "Turning a syllabus into daily study sessions requires translating course material, deadlines and workload into a practical plan.",

    solution:
      "StudyMate combines a React planner with FastAPI services for syllabus OCR, topic difficulty, scheduling and progress.",

    architecture: {
      summary:
        "Subjects and OCR → editable topics → difficulty and schedule → calendar and progress",

      steps: [
        {
          name: "Import topics",

          detail:
            "Users can add subjects and topics or review text extracted from a syllabus image.",
        },

        {
          name: "Generate the plan",

          detail:
            "Difficulty inputs and exam dates feed the scheduling path. The calendar lets users review sessions.",
        },

        {
          name: "Review progress",

          detail:
            "The interface includes analytics and a separate study assistant integration.",
        },
      ],
    },

    contribution:
      "My repository history records React application setup and work on routing and authentication.",

    implementation:
      "The source includes React planner components, FastAPI authentication and schedule routes, OCR utilities and a saved difficulty model.",

    evaluation:
      "OCR, scheduling, analytics and assistant paths were reviewed in source. No external demo or learning outcome study was verified.",

    challenges:
      "Extraction depends on image quality and comes back as material for review. The schedule is shaped by supplied dates and capacity.",

    evidenceLinks: [
      {
        path: "https://github.com/srikar123s/Studymate/tree/main/backend/routes",

        label: "FastAPI planning routes",
      },

      {
        path: "https://github.com/srikar123s/Studymate/tree/main/frontend/src",

        label: "Planner frontend",
      },
    ],
  },

  "adaptive-layout-engine": {
    subtitle: "Constraint-driven composition across display surfaces",

    badge: "TypeScript systems project",

    problem:
      "One ad has to remain readable across portrait, broadcast and kiosk formats with different proportions and usable areas.",

    solution:
      "The engine separates geometric placement from rendering and ranks composition candidates against the surface profile.",

    architecture: {
      summary:
        "Ad specification and surface profile → candidates → geometry checks → scoring and audit log",

      steps: [
        {
          name: "Measure usable bounds",

          detail:
            "The resolver derives a safe rectangle and reads text, tap and surface constraints.",
        },

        {
          name: "Generate and adjust",

          detail:
            "It evaluates multiple compositions, resolves overlaps and reduces or hides lower-priority elements when space is limited.",
        },

        {
          name: "Select and explain",

          detail:
            "Candidate scoring chooses a layout with validity flags and emits reasons for the decision. The preview renders its coordinates.",
        },
      ],
    },

    contribution:
      "My public repository and commit authorship identify my work on the TypeScript resolver and its interactive preview.",

    implementation:
      "The pure TypeScript engine separates layout geometry and scoring from the React interface. The repository also contains Vitest coverage.",

    evaluation:
      "The public source, resolver, test directory and hosted preview were checked. The resolver’s scores describe its own layout criteria.",

    challenges:
      "The engine depends on the sizes and priorities supplied in the specification. Its scores do not measure conversion or engagement.",

    evidenceLinks: [
      {
        path: "https://github.com/srikar123s/Adaptive-Layout-Engine-for-Multi-Surface-Ads/blob/7e00934751d3b1977f96d2eb7d184f701ccfdcbd/src/engine/resolver.ts",

        label: "Constraint resolver",
      },

      {
        path: "https://github.com/srikar123s/Adaptive-Layout-Engine-for-Multi-Surface-Ads/tree/main/tests",

        label: "Geometry and resolver tests",
      },
    ],
  },

  "hardware-shop-os": {
    subtitle: "Offline-first ordering and shop operations",

    badge: "Flutter systems project",

    problem:
      "A hardware counter needs to keep billing and order history available when connectivity drops and to track unfinished deliveries and procurement.",

    solution:
      "The Flutter app combines local billing, product and customer records, procurement and contractor ledgers. Its wholesale configuration adds a sync outbox.",

    architecture: {
      summary:
        "Flutter order workflow → local SQLite records → optional Firebase sync",

      steps: [
        {
          name: "Prepare a bill",

          detail:
            "The order-preview screen calculates totals and tracks customer-specific completed prices.",
        },

        {
          name: "Track fulfillment",

          detail:
            "Orders, delivery and procurement have separate views and models. Contractors have a dedicated ledger workflow.",
        },

        {
          name: "Queue synchronization",

          detail:
            "The wholesale path uses a repository and retryable outbox around cloud sync. The retail configuration uses local storage.",
        },
      ],
    },

    contribution:
      "My source history records the data models, repositories and screen work, including the order preview and customer rate history tests.",

    implementation:
      "Flutter screens, SQLite access, cloud functions and Android build configuration live in the source repository.",

    evaluation:
      "Source and checked-in rate history tests were reviewed. A public app-store release and live store deployment remain unverified.",

    challenges:
      "Cloud synchronization requires project configuration and authorized partner devices. Source evidence uses no customer or ledger data in this portfolio.",

    evidenceLinks: [
      {
        path: "https://github.com/srikar123s/shop/blob/main/lib/screens/order_preview_screen.dart",

        label: "Order preview implementation",
      },

      {
        path: "https://github.com/srikar123s/shop/blob/main/test/customer_rate_history_test.dart",

        label: "Rate history tests",
      },
    ],
  },

  chronowidget: {
    subtitle: "Clock, weather and customization for Android home screens",

    badge: "Android systems project",

    problem:
      "A home-screen widget needs predictable updates and a way to preview preferences before changing the installed widget.",

    solution:
      "ChronoWidget combines Kotlin widget providers and Compose screens with configurable clock and weather content.",

    architecture: {
      summary:
        "Preferences and preview → widget provider → scheduled weather updates and cache",

      steps: [
        {
          name: "Choose the presentation",

          detail:
            "The app includes layout, colour and interaction preferences with an in-app preview.",
        },

        {
          name: "Load weather",

          detail:
            "Provider adapters and a repository feed a cache. A background worker refreshes weather.",
        },

        {
          name: "Update the home screen",

          detail:
            "The Android widget provider reads settings and weather state to render the current view.",
        },
      ],
    },

    contribution:
      "My commits record the widget and configuration screens, weather and location modules, and related tests.",

    implementation:
      "The Android codebase contains Kotlin app modules, widget layouts and tests for preferences, weather, date formatting and click actions.",

    evaluation:
      "The source and test files were verified. A store listing and physical-device compatibility were outside the audit.",

    challenges:
      "Launcher support, Android background scheduling and location permission influence behaviour.",

    evidenceLinks: [
      {
        path: "https://github.com/srikar123s/widget/tree/main/app/src/main/java/com/srikar/chronowidget",

        label: "Android implementation",
      },

      {
        path: "https://github.com/srikar123s/widget/tree/main/app/src/test",

        label: "Widget tests",
      },
    ],
  },

  "content-verse": {
    subtitle: "Wallet-connected registration and ownership lookup",

    badge: "Web application prototype",

    problem:
      "A viewer needs a way to connect a piece of digital content to a registration record and inspect who holds that record.",

    solution:
      "A React frontend connects to a browser wallet and exposes registration, marketplace and ownership views around a Solidity contract.",

    architecture: {
      summary:
        "Wallet connection → registration and storage reference → contract-backed lookup",

      steps: [
        {
          name: "Connect and register",

          detail:
            "The UI connects to a browser wallet and has an upload and registration flow.",
        },

        {
          name: "Read records",

          detail:
            "Marketplace and owned-content views use the blockchain client to display the recorded items.",
        },

        {
          name: "Check attribution",

          detail:
            "A verification view looks up the contract’s ownership record.",
        },
      ],
    },

    contribution:
      "My source history records implementation across registration, purchase, ownership verification and wallet connection components.",

    implementation:
      "The checked-in code includes a Solidity contract, React wallet context and IPFS integration in the upload flow.",

    evaluation:
      "The public source and hosted entry were reachable. Wallet transactions and deployed contract behaviour were outside the audit.",

    challenges:
      "A contract ownership record reflects the application’s registry. Its legal interpretation and mainnet deployment remain unverified.",

    evidenceLinks: [
      {
        path: "https://github.com/srikar123s/content-verse-/commit/342d9cc79e6058d5ef7237bd5d303300dd65dcd6",

        label: "Contract and wallet UI commit",
      },

      {
        path: "https://raw.githubusercontent.com/srikar123s/content-verse-/c7ce86a0a450b529fb385c67fed292810af2fe92/Screenshot%202026-12-12%20132140.png",
        label: "Wallet entry screenshot from a later revision",
      },

      {
        path: "https://github.com/srikar123s/content-verse-/tree/main/project/contracts",

        label: "Ownership contract",
      },

      {
        path: "https://github.com/srikar123s/content-verse-/tree/main/project/src/components",

        label: "Registration and verification UI",
      },

      {
        path: "https://content-verse-orcin.vercel.app/",

        label: "Hosted wallet entry",
      },
    ],
  },

  "crop-connect-html": {
    subtitle: "Static catalog and cart prototype",

    badge: "Frontend prototype",

    problem:
      "The initial storefront explores organizing agricultural categories and carrying selected items into a checkout interface.",

    solution:
      "Separate HTML pages present seeds, fertilizers and tools. JavaScript manages the shopping-cart view and browser-local selection.",

    architecture: {
      summary:
        "HTML category pages and product data → JavaScript cart → checkout page",

      steps: [
        {
          name: "Browse categories",

          detail:
            "Static pages and product data represent the three agricultural product groups.",
        },

        {
          name: "Keep a cart",

          detail:
            "The cart script updates quantities and totals and saves selections to localStorage.",
        },

        {
          name: "Preview checkout",

          detail:
            "A separate checkout page presents the interface for reviewing order details.",
        },
      ],
    },

    contribution:
      "The public source under my account records the static storefront as a separate repository from the React and Express v1 project.",

    implementation:
      "The project is organized as HTML, CSS, JavaScript and a product data file, with separate home, category and checkout pages.",

    evaluation:
      "The source home page and cart script were verified. The Vercel root returns 404. Checkout interactions and deployment remain unverified.",

    challenges:
      "The portfolio presents the browser-side prototype separately from the full-stack Crop Connect (v1) application.",

    evidenceLinks: [
      {
        path: "https://github.com/srikar123s/crop-connect/commit/191787727549ced133f5f9568c7a97062a83e9f4",

        label: "Home and category page commit",
      },

      {
        path: "https://github.com/srikar123s/crop-connect/blob/main/home.html",

        label: "Storefront entry",
      },

      {
        path: "https://github.com/srikar123s/crop-connect/blob/main/script.js",

        label: "Cart script",
      },
    ],
  },
}
