import type { LicenseInfo } from "./types";

export const LICENSES: LicenseInfo[] = [
  {
    slug: "mit",
    name: "MIT",
    fullName: "MIT License",
    summary:
      "A short, permissive open-source license that lets teams integrate, modify, and ship software in commercial or private AI stacks with minimal conditions.",
    permissions: ["Commercial use", "Modification", "Distribution", "Private use"],
    conditions: ["License and copyright notice"],
  },
  {
    slug: "apache-2-0",
    name: "Apache-2.0",
    fullName: "Apache License 2.0",
    summary:
      "A permissive enterprise-friendly license with an explicit patent grant, widely used by inference engines, vector databases, and AI SDKs.",
    permissions: [
      "Commercial use",
      "Modification",
      "Distribution",
      "Patent use",
      "Private use",
    ],
    conditions: [
      "License and copyright notice",
      "State changes",
    ],
  },
  {
    slug: "agpl-3-0",
    name: "AGPL-3.0",
    fullName: "GNU Affero General Public License v3.0",
    summary:
      "A strong copyleft license requiring source code disclosure even when modified software is hosted as a network service or SaaS API.",
    permissions: ["Commercial use", "Modification", "Distribution", "Private use"],
    conditions: [
      "Disclose source",
      "Network use is distribution",
      "Same license",
    ],
  },
  {
    slug: "bsd-3-clause",
    name: "BSD-3-Clause",
    fullName: "BSD 3-Clause New or Revised License",
    summary:
      "A permissive license allowing almost unlimited redistribution and modification while prohibiting endorsement using contributor names.",
    permissions: ["Commercial use", "Modification", "Distribution", "Private use"],
    conditions: ["License and copyright notice"],
  },
  {
    slug: "mpl-2-0",
    name: "MPL-2.0",
    fullName: "Mozilla Public License 2.0",
    summary:
      "A file-level weak copyleft license that balances open modifications to core files with easy integration alongside proprietary modules.",
    permissions: [
      "Commercial use",
      "Modification",
      "Distribution",
      "Patent use",
      "Private use",
    ],
    conditions: ["Disclose source (modified files)", "Same license (file-level)"],
  },
  {
    slug: "gpl-3-0",
    name: "GPL-3.0",
    fullName: "GNU General Public License v3.0",
    summary:
      "A copyleft license ensuring derivative works distributed to users remain free and open source under the same license terms.",
    permissions: [
      "Commercial use",
      "Modification",
      "Distribution",
      "Patent use",
      "Private use",
    ],
    conditions: ["Disclose source", "Same license", "State changes"],
  },
  {
    slug: "elastic-2-0",
    name: "Elastic-2.0",
    fullName: "Elastic License 2.0",
    summary:
      "A source-available license permitting free self-hosting, modification, and internal commercial use while restricting third-party managed hosting.",
    permissions: ["Internal commercial use", "Modification", "Distribution"],
    conditions: ["No managed service resale", "License notice"],
  },
  {
    slug: "sustainable-use",
    name: "Sustainable-Use",
    fullName: "Sustainable Use License (Fair-Code)",
    summary:
      "A source-available fair-code license permitting free self-hosting, internal business use, and custom extensions while restricting commercial SaaS resale.",
    permissions: ["Internal commercial use", "Modification", "Self-hosting"],
    conditions: ["No hosted SaaS resale", "License notice"],
  },
  {
    slug: "polyform-noncommercial",
    name: "PolyForm-Noncommercial",
    fullName: "PolyForm Noncommercial License 1.0.0",
    summary:
      "A source-available license that permits personal, educational, and internal noncommercial use while reserving commercial use for a separate license from the author.",
    permissions: ["Noncommercial use", "Modification", "Distribution"],
    conditions: ["No commercial use", "License notice"],
  },
];

export function licenseNameToSlug(name: string): string {
  return name.toLowerCase().replace(/\./g, "-");
}

export function getLicenseBySlug(slug: string): LicenseInfo | undefined {
  const norm = slug.toLowerCase().replace(/\./g, "-");
  return LICENSES.find((l) => l.slug === norm);
}
