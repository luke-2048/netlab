export type Tool = {
  name: string;
  description: string;
};

export const site = {
  name: "NetLab",
  tagline:
    "A hands-on toolbox for networking, IT infrastructure and cloud — built and operated as a production project.",
  githubUrl: "https://github.com/luke-2048/netlab",
  // TODO: replace with your LinkedIn profile URL, e.g. "https://www.linkedin.com/in/your-handle/".
  linkedinUrl: "https://www.linkedin.com/",
} as const;

export const upcomingTools: readonly Tool[] = [
  {
    name: "Subnet calculator",
    description: "IPv4/IPv6 CIDR math: network, broadcast, host ranges and subnetting plans.",
  },
  {
    name: "DNS & mail analyzer",
    description: "Record lookups plus SPF, DKIM, DMARC and MX checks for a domain.",
  },
  {
    name: "HTTP/TLS inspector",
    description: "Response headers, redirects, certificate chain and TLS configuration.",
  },
  {
    name: "Infrastructure as Code",
    description: "The Vercel project managed with Terraform, documented end to end.",
  },
];
