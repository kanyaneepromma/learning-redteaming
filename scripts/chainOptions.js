// --- MODULE 2: ATTACK CHAIN ARCHITECT ---
const chainOptions = {
  recon: [
    {
      id: "r1",
      name: "LinkedIn OSINT",
      text: "Gather public domains and employee email schemas.",
      success: 0.9,
      threat: "Low",
    },
    {
      id: "r2",
      name: "Aggressive Port Scan",
      text: "Nmap active queries. Noisy.",
      success: 0.7,
      threat: "High",
    },
  ],
  access: [
    {
      id: "a1",
      name: "Macro Phishing",
      req: "r1",
      text: "Email Excel with VBA payloads based on OSINT.",
      success: 0.65,
      threat: "High",
    },
    {
      id: "a2",
      name: "Struts CVE Exploit",
      req: "r2",
      text: "Exploit known RCE discovered in port scan.",
      success: 0.8,
      threat: "High",
    },
  ],
  evasion: [
    {
      id: "e1",
      name: "AMSI Bypass Patch",
      text: "Patch target memory space to trick Windows Defender.",
      success: 0.75,
      threat: "Low",
    },
    {
      id: "e2",
      name: "LOLBAS",
      text: "Use native pre-installed binaries (certutil).",
      success: 0.85,
      threat: "Medium",
    },
  ],
  lateral: [
    {
      id: "l1",
      name: "BloodHound Map",
      text: "Collect AD relationships.",
      success: 0.8,
      threat: "Medium",
    },
    {
      id: "l2",
      name: "Pass-the-Hash",
      text: "Auth across machines using NTLM hashes.",
      success: 0.9,
      threat: "Low",
    },
  ],
};
