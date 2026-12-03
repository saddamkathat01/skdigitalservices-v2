export interface InsightSection {
  heading: string;
  body: string[];
  codeSnippet?: {
    language: string;
    caption: string;
    code: string;
  };
  bullets?: string[];
}

export interface InsightPost {
  slug: string;
  title: string;
  subtitle: string;
  category:
    | "Payment Security"
    | "Frontend Architecture"
    | "Salesforce & CRM"
    | "Technical SEO";
  publishedDate: string;
  readTime: string;
  author: {
    name: string;
    role: string;
  };
  summary: string;
  keyTakeaways: string[];
  sections: InsightSection[];
  relatedServiceSlug: string;
}

export const INSIGHT_POSTS: InsightPost[] = [
  {
    slug: "zero-trust-payment-gateway-integration-aes128-audit-logs",
    title:
      "Architecting Zero-Trust Payment Gateway Integrations: Server-Side Validation & Insert-First Audit Logs",
    subtitle:
      "Lessons learned from reconciling ₹1.85 Cr+ in university fee transactions with zero financial discrepancies.",
    category: "Payment Security",
    publishedDate: "November 2026",
    readTime: "6 min read",
    author: {
      name: "Saddam Kathat",
      role: "Founder & Lead Full-Stack Engineer",
    },
    summary:
      "A practical architectural breakdown of how to prevent frontend fee tampering, resolve HTTPS mixed-content callback blocks, and guarantee 100% transaction traceability using insert-first database audit logging.",
    keyTakeaways: [
      "Never trust hidden HTML inputs or client-side JavaScript totals when constructing encrypted payment payloads.",
      "Always persist raw encrypted and decrypted bank callbacks into an immutable audit log before running business logic.",
      "Build standalone environment health checks and payload inspectors to isolate OpenSSL or IP-whitelisting issues fast.",
    ],
    sections: [
      {
        heading: "1. Why Frontend Amount Validation Fails in Production",
        body: [
          "A common vulnerability in custom fee portals and e-commerce checkouts is computing the payable amount in the browser and passing it through a hidden form field to the payment initiation endpoint. Any user with browser DevTools can modify that value before submission.",
          "In a zero-trust payment pipeline, the initiation endpoint accepts only a verified record identifier (such as an enrollment or order ID), queries the active fee rules directly from the database on the server, and computes the exact payable amount immediately before encryption.",
        ],
        codeSnippet: {
          language: "php",
          caption: "Server-side fee computation before AES-128 payload encryption",
          code: `// Re-verify payable amount strictly server-side on POST
$stmt = $pdo->prepare("SELECT base_fee, late_fee, due_date FROM fee_rules WHERE rule_id = :id AND is_active = 1");
$stmt->execute([':id' => $ruleId]);
$rule = $stmt->fetch(PDO::FETCH_ASSOC);

$now = new DateTime('now', new DateTimeZone('Asia/Kolkata'));
$due = new DateTime($rule['due_date'], new DateTimeZone('Asia/Kolkata'));

$totalFee = (float)$rule['base_fee'] + ($now > $due ? (float)$rule['late_fee'] : 0.00);
$formattedAmount = number_format($totalFee, 2, '.', '');`,
        },
      },
      {
        heading: "2. The Insert-First Audit Log Pattern",
        body: [
          "During high-concurrency fee deadlines, network timeouts or database deadlocks can interrupt a payment callback after a customer's bank account has already been debited. If your code updates the primary enrollment or order table first and fails mid-way, you lose the bank's transaction reference.",
          "To eliminate blind spots, every callback endpoint should follow an insert-first strategy: decrypt the incoming gateway payload and immediately insert the raw encrypted string, decrypted fields, status code, and gateway transaction ID into a dedicated payment_logs table before executing any status updates.",
        ],
        bullets: [
          "Guarantees an immutable audit trail even if downstream business rules throw an exception.",
          "Allows finance teams to reconcile edge-case transactions without digging through raw web-server access logs.",
          "Enables idempotent status locks so already-paid records cannot be double-charged.",
        ],
      },
      {
        heading: "3. Avoiding HTTPS Mixed-Content Callback Blocks",
        body: [
          "When redirecting back from a bank's https:// hosted listener to your callback URL, modern browsers block POST submissions if the return URL in your encrypted payload starts with http://—even when an SSL certificate is installed on the server. Always enforce explicit HTTPS protocol resolution in your callback URL constants.",
        ],
      },
    ],
    relatedServiceSlug: "business-portals-automation",
  },
  {
    slug: "building-browser-based-2d-cad-engine-react-html5-canvas",
    title:
      "Engineering a Zero-Install 2D CAD Studio in React & HTML5 Canvas (Lessons from SKCAD)",
    subtitle:
      "How coordinate transformations, object snapping, and layered rendering work inside modern web browsers.",
    category: "Frontend Architecture",
    publishedDate: "October 2026",
    readTime: "5 min read",
    author: {
      name: "Saddam Kathat",
      role: "Founder & Creator of SKCAD",
    },
    summary:
      "Desktop CAD software requires gigabytes of installation and high-end hardware. Here is how we structured SKCAD's coordinate system, snap engine, and state model using React, TypeScript, and HTML5 Canvas.",
    keyTakeaways: [
      "Separate world-space engineering coordinates from screen-space pixel coordinates to support smooth zoom and pan.",
      "Keep high-frequency mouse movement rendering inside an HTML5 Canvas loop rather than triggering React re-renders on every pixel.",
      "Use Spatial Grid or bounding-box proximity checks for instant endpoint, midpoint, and center object snapping.",
    ],
    sections: [
      {
        heading: "1. World Coordinates vs. Screen Pixels",
        body: [
          "In a technical drafting application like SKCAD, a line drawn by a civil engineer represents real-world dimensions—not raw browser pixels. Hardcoding canvas pixel positions makes zooming, panning, and accurate measurement impossible.",
          "By maintaining a camera transform state (panX, panY, zoomScale), every pointer event is converted from screen space into world space before snapping or committing geometry to the drawing store.",
        ],
        codeSnippet: {
          language: "typescript",
          caption: "Screen-to-World coordinate transformation in TypeScript",
          code: `export function screenToWorld(
  screenX: number,
  screenY: number,
  camera: { panX: number; panY: number; zoom: number }
) {
  return {
    x: (screenX - camera.panX) / camera.zoom,
    y: (screenY - camera.panY) / camera.zoom,
  };
}`,
        },
      },
      {
        heading: "2. Preventing React Render Bottlenecks on Canvas",
        body: [
          "Moving a cursor across a drafting viewport fires dozens of pointer events per second. Storing live cursor preview coordinates in top-level React state causes unnecessary component tree re-renders.",
          "Instead, React manages toolbars, layer visibility panels, and committed entity lists, while transient rubber-band previews and snap crosshairs render directly on the HTML5 Canvas layer at 60fps.",
        ],
      },
    ],
    relatedServiceSlug: "custom-web-saas-development",
  },
  {
    slug: "simplifying-salesforce-crm-architecture-mental-models",
    title:
      "Teaching Salesforce CRM Through Real-World Analogies: Why Mental Models Beat Memorization",
    subtitle:
      "Insights from writing the Salesforce Career Path Series for aspiring administrators and developers.",
    category: "Salesforce & CRM",
    publishedDate: "September 2026",
    readTime: "4 min read",
    author: {
      name: "Saddam Kathat",
      role: "Author, Salesforce Career Path Series",
    },
    summary:
      "Newcomers to enterprise CRM platforms often get overwhelmed by terminology like Objects, Permission Sets, and Sharing Rules. Here is how mapping cloud architecture to everyday physical systems accelerates mastery.",
    keyTakeaways: [
      "Think of Standard and Custom Objects as structured spreadsheets, where Fields are columns and Records are individual rows.",
      "Separate object-level access (Profiles & Permission Sets) from record-level visibility (OWD & Sharing Rules) early in your learning.",
      "Master declarative automation (Flows) before writing custom Apex triggers.",
    ],
    sections: [
      {
        heading: "1. The Spreadsheet Analogy for Data Modeling",
        body: [
          "When writing Salesforce for Beginners (2026), my primary goal was removing artificial jargon barriers. If you understand how a workbook organizes data into tabs, columns, and rows, you already understand 80% of relational CRM data modeling.",
          "An Object is simply a specialized table, a Field defines the data type of each column, and Lookup or Master-Detail relationships act as the hyperlinks connecting customer records to invoices, cases, and opportunities.",
        ],
      },
      {
        heading: "2. Layered Security Without Confusion",
        body: [
          "Enterprise security becomes intuitive when visualized as a building: Profiles and Permission Sets determine which rooms (Objects) you hold keys to enter, while Organization-Wide Defaults and Sharing Rules determine which specific filing cabinets (Records) inside that room you are allowed to open.",
        ],
      },
    ],
    relatedServiceSlug: "custom-web-saas-development",
  },
  {
    slug: "safe-website-redesign-migration-checklist-nextjs-301-redirects",
    title:
      "How to Redesign an Agency or Business Website in Next.js Without Losing Google Rankings",
    subtitle:
      "A step-by-step technical SEO migration checklist covering URL mapping, 301 redirects, and JSON-LD schema.",
    category: "Technical SEO",
    publishedDate: "August 2026",
    readTime: "5 min read",
    author: {
      name: "Saddam Kathat",
      role: "Founder & Lead Full-Stack Engineer",
    },
    summary:
      "Rebuilding an existing static or WordPress site in Next.js delivers massive speed gains—but changing URL slugs without permanent 301 redirects can wipe out years of search indexing. Follow this migration protocol.",
    keyTakeaways: [
      "Export every indexed URL from Google Search Console and your existing sitemap before deploying the new Next.js build.",
      "Configure permanent 301 redirects in next.config.ts for every legacy route whose slug changed.",
      "Use Next.js App Router Metadata API and JSON-LD structured data to clarify business location and service offerings.",
    ],
    sections: [
      {
        heading: "1. Audit & Map Every Legacy URL Before Launch",
        body: [
          "Before pointing your domain to a new Next.js deployment, list every live HTML, PHP, or WordPress slug currently indexed by Google. If your old site used /web-development.html and your new Next.js route is /services/custom-web-saas-development, returning a 404 Not Found error forces search engines to drop that page's authority.",
        ],
        codeSnippet: {
          language: "typescript",
          caption: "Configuring permanent 301 redirects in next.config.ts",
          code: `import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/web-development.html",
        destination: "/services/custom-web-saas-development",
        permanent: true, // Sends HTTP 308/301 permanent redirect
      },
    ];
  },
};

export default nextConfig;`,
        },
      },
      {
        heading: "2. Align Metadata, Canonical Tags & Local Signals",
        body: [
          "Set metadataBase in your root layout so OpenGraph images and canonical URLs resolve cleanly to your primary domain. Combine fast server-rendered pages with clear service headings and verifiable regional presence so search engines index your company accurately.",
        ],
      },
    ],
    relatedServiceSlug: "technical-seo-digital-growth",
  },
];