export const DEVELOPER_ROLES = [
    "Frontend Developer",
    "Backend Developer",
    "Full-Stack Developer",
    "Mobile App Developer",
    "UI/UX Designer",
    "DevOps Engineer",
    "QA / Tester",
    "CRM / ERP Expert",
    "School / LMS Specialist",
    "E-commerce Expert",
    "Payments & Integrations",
    "Business Intelligence (BI)",
    "Security Specialist"
] as const;

export type DeveloperRole = (typeof DEVELOPER_ROLES)[number];

export const COMMISSIONER_VERTICALS = [
    "SMEs",
    "Schools & Education",
    "NGOs",
    "E-commerce",
    "Real Estate",
    "Healthcare",
    "Government / Parastatals"
] as const;

export type CommissionerVertical = (typeof COMMISSIONER_VERTICALS)[number];
