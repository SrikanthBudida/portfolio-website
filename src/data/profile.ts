/**
 * Single source of truth for everything shown on the site.
 * Only facts provided by Srikanth are included here — nothing invented.
 * To add certifications, add entries to `certifications` with a verification URL;
 * the section appears automatically once the list is non-empty.
 */

export const GITHUB_USERNAME =
  process.env.NEXT_PUBLIC_GITHUB_USERNAME ?? "SrikanthBudida";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  `https://${GITHUB_USERNAME.toLowerCase()}.github.io/portfolio-website`;

export const profile = {
  name: "Srikanth Budida",
  role: "Administrator – Endpoint Management",
  company: "FinMkt",
  startDate: "2024-02-19",
  headline: "Endpoint Management · Microsoft 365 · Security Operations · Automation",
  summary:
    "I manage and secure Windows and macOS fleets with Microsoft Intune, run security monitoring with Wazuh, protect data with Microsoft Purview, and write PowerShell and Power Automate tooling so routine IT work runs itself.",
  linkedin: "https://www.linkedin.com/in/srikanth-budida/",
  github: `https://github.com/${GITHUB_USERNAME}`,
  // Put your resume at public/resume.pdf — the download button appears automatically.
  resumePath: "/resume.pdf",
};

export const about = [
  "I work as an Endpoint Management Administrator at FinMkt, where I've been responsible for keeping Windows and macOS devices managed, compliant and secure since February 2024.",
  "My day-to-day spans Microsoft Intune policy design, disk encryption with BitLocker and FileVault, Wazuh agent rollout and alert triage, and Microsoft Purview data protection. When a task repeats, I automate it — with PowerShell for device and admin work, and Power Automate with SharePoint for business workflows like vendor renewals.",
  "I'm building toward endpoint security engineering and security automation, and I'm currently going deeper on the Microsoft Graph API and Defender for Endpoint.",
];

export type SkillGroup = { title: string; icon: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Endpoint Management",
    icon: "Laptop",
    skills: [
      "Microsoft Intune",
      "Windows 10/11 Administration",
      "macOS Device Management",
      "BitLocker & FileVault",
      "Compliance & Configuration Policies",
      "App Deployment",
    ],
  },
  {
    title: "Identity & Microsoft 365",
    icon: "Users",
    skills: ["Microsoft 365 Administration", "Microsoft Entra ID", "SharePoint Online"],
  },
  {
    title: "Security Operations",
    icon: "ShieldCheck",
    skills: [
      "Wazuh SIEM & Security Monitoring",
      "Microsoft Defender for Endpoint",
      "Vulnerability Alert Triage",
      "Cybersecurity & Endpoint Security",
      "Security Operations & Governance",
    ],
  },
  {
    title: "Data Protection",
    icon: "Lock",
    skills: ["Microsoft Purview DLP", "Sensitivity Labels", "eDiscovery"],
  },
  {
    title: "Automation & Reporting",
    icon: "Workflow",
    skills: [
      "PowerShell Automation",
      "Power Automate",
      "Power BI",
      "Microsoft Graph API (learning)",
      "IT Asset Management",
    ],
  },
  {
    title: "Platforms & Tools",
    icon: "Terminal",
    skills: ["Linux Administration (Red Hat)", "Git", "GitHub"],
  },
];

export const experience = {
  role: profile.role,
  company: profile.company,
  start: profile.startDate,
  highlights: [
    "Manage Windows and macOS endpoints with Microsoft Intune.",
    "Create device compliance and configuration policies.",
    "Deploy applications and security configurations to managed devices.",
    "Manage disk encryption with BitLocker (Windows) and FileVault (macOS).",
    "Deploy and monitor Wazuh agents across the fleet.",
    "Investigate vulnerability alerts and security events.",
    "Build security dashboards and alert automation.",
    "Develop PowerShell scripts for IT administration.",
    "Automate vendor renewal reminders with Power Automate and SharePoint.",
    "Build IT asset management and reporting solutions.",
    "Configure Microsoft Purview DLP policies and Sensitivity Labels.",
    "Explore eDiscovery and Microsoft Defender security features.",
  ],
};

export type Project = {
  repo: string;
  title: string;
  description: string;
  features: string[];
  stack: string[];
  icon: string;
};

export const projects: Project[] = [
  {
    repo: "intune-endpoint-toolkit",
    title: "Intune Endpoint Management Toolkit",
    description:
      "PowerShell scripts that report device compliance, BitLocker status, installed apps, Windows Update state and overall device health — packaged to run as Intune detection/remediation scripts.",
    features: ["Compliance checks", "BitLocker reporting", "App inventory", "Update status", "Health score"],
    stack: ["PowerShell", "Pester", "Intune"],
    icon: "Laptop",
  },
  {
    repo: "wazuh-security-dashboard",
    title: "Wazuh Security Operations Dashboard",
    description:
      "Ingests Wazuh alert JSON, collapses duplicates, aggregates alerts per device, tracks CVEs and produces incident reports through a web dashboard and REST API.",
    features: ["Duplicate detection", "Per-device aggregation", "CVE tracking", "Incident reports"],
    stack: ["Python", "FastAPI", "SQLite", "Chart.js"],
    icon: "ShieldAlert",
  },
  {
    repo: "it-asset-management",
    title: "IT Asset Management System",
    description:
      "Device inventory, employee-to-device assignment with history, warranty expiry tracking and software license seat management with a reporting dashboard.",
    features: ["Device inventory", "Assignments", "Warranty alerts", "License seats", "CSV export"],
    stack: ["Python", "FastAPI", "SQLite"],
    icon: "Boxes",
  },
  {
    repo: "vendor-renewal-automation",
    title: "Vendor Renewal Automation",
    description:
      "Tracks vendor contracts and sends reminder emails at 60, 30, 15 and 7 days before renewal — never twice for the same milestone — with a status dashboard.",
    features: ["60/30/15/7-day reminders", "Idempotent sends", "SMTP / MailHog", "Status dashboard"],
    stack: ["Python", "FastAPI", "SMTP", "Docker"],
    icon: "CalendarClock",
  },
  {
    repo: "powershell-automation-library",
    title: "PowerShell IT Automation Library",
    description:
      "A reusable PowerShell module for Windows administration: disk health, safe temp cleanup with -WhatIf, application inventory, system info and security baseline checks.",
    features: ["Disk health", "Temp cleanup", "Inventory", "Security checks", "Logging"],
    stack: ["PowerShell", "Pester", "PSScriptAnalyzer"],
    icon: "TerminalSquare",
  },
  {
    repo: "ai-governance-platform",
    title: "AI Governance & Access Management",
    description:
      "Discovers AI tool usage from proxy/DNS logs, applies approved/blocked policy per user group, logs security events and surfaces shadow AI on a governance dashboard.",
    features: ["AI tool discovery", "Allow/block policy", "Group-based access", "Shadow AI alerts"],
    stack: ["Python", "FastAPI", "SQLite"],
    icon: "BrainCircuit",
  },
];

/** Verified certifications only. Each needs a public verification link. */
export const certifications: { name: string; issuer: string; date: string; verifyUrl: string }[] = [];

/** Technical contributions, drawn from actual work (no invented metrics). */
export const achievements = [
  {
    title: "Fleet-wide endpoint security monitoring",
    text: "Rolled out and monitored Wazuh agents, then investigated the vulnerability alerts and security events they surfaced.",
  },
  {
    title: "Security dashboards & alert automation",
    text: "Built dashboards and automation so security alerts are visible and actionable instead of buried in raw logs.",
  },
  {
    title: "Automated vendor renewals",
    text: "Replaced manual tracking with a Power Automate + SharePoint workflow that reminds owners before vendor contracts renew.",
  },
  {
    title: "Data protection with Microsoft Purview",
    text: "Configured DLP policies and Sensitivity Labels to protect sensitive information across Microsoft 365.",
  },
  {
    title: "Encryption across Windows and macOS",
    text: "Managed BitLocker and FileVault through Intune so devices meet encryption requirements.",
  },
  {
    title: "IT asset management & reporting",
    text: "Built asset tracking and reporting solutions to keep device, ownership and lifecycle data accurate.",
  },
];
