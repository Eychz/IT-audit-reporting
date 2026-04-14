export const chapters = [
  {
    id: "5.03",
    title: "IS Change Management",
    description: "Overseeing and facilitating software, hardware, and IT process modifications for smooth operation and evolution.",
    sections: [
      {
        title: "Change Management Process",
        content: `IS change management ITGCs encompass a structured approach to implementing IT system changes, ensuring they are made securely, efficiently, and controlled.
        
        The process typically follows these key stages:
        • Initiation: Requests from users, IT, or stakeholders outlining scope and rationale.
        • Preliminary Evaluation: In-depth assessment of feasibility, impact, and urgency.
        • Planning: Defining scope, objectives, timelines, and resource allocation.
        • Testing & Validation: Unit, integration, and UAT to ensure functionality without unforeseen issues.
        • CAB Approval: Final vetting by the Change Advisory Board before production transition.
        • Implementation: Execution during low-impact windows with prepared back-out plans.
        • PIR: Post-Implementation Review to evaluate effectiveness and capture lessons learned.`
      },
      {
        title: "Relevant Risks",
        type: "grid",
        items: [
          { 
            title: "Unauthorized Changes", 
            description: "Changes made without proper authorization.",
            longDescription: "Unauthorized changes occur when changes to IT systems are made without proper authorization or oversight. These can lead to system failures, security breaches, and data loss. They undermine the stability and reliability of IT systems. To mitigate this, robust controls must ensure all changes are authorized, documented, and tracked."
          },
          { 
            title: "Inadequate Testing", 
            description: "Untested changes introduce errors.",
            longDescription: "When changes to IT systems are not thoroughly tested, they can introduce errors and vulnerabilities. These issues can disrupt business operations and compromise data security. Effective change management requires comprehensive testing procedures to ensure changes do not adversely affect system performance or security."
          },
          { 
            title: "Poor Documentation", 
            description: "Hinders troubleshooting and accountability.",
            longDescription: "Without proper documentation, tracking the history and impact of changes becomes more difficult. This lack can hinder troubleshooting efforts and accountability. Maintaining detailed records of all changes, including their purpose, implementation details, and effects, is essential for a stable environment."
          },
          { 
            title: "Lack of Communication", 
            description: "Leads to user confusion and misuse.",
            longDescription: "If stakeholders, including IT staff and end-users, are not informed about changes, it can lead to confusion, misuse of systems, and reduced productivity. Effective communication strategies ensure that all relevant parties know and understand the changes and their impact."
          },
          { 
            title: "Regulatory Non-Compliance", 
            description: "Legal penalties and reputational damage.",
            longDescription: "Changes to IT systems must comply with relevant laws and industry standards. Failure to ensure compliance can lead to legal penalties, financial losses, and reputational damage. Organizations must integrate compliance checks directly into their change management processes."
          },
          { 
            title: "Inadequate Training", 
            description: "Underutilization or incorrect use.",
            longDescription: "Inadequate training and support for users following changes can lead to underutilization or incorrect use of updated systems. Users need to be trained and supported to adapt effectively, ensuring that the full benefits of changes are realized and users remain proficient."
          }
        ]
      },
      {
        title: "IT General Controls (ITGC)",
        type: "tabs",
        items: [
          {
            title: "Request Evaluation",
            description: "Assess feasibility, impact, and alignment before approval.",
            longDescription: "The primary objective is to ensure all proposed changes undergo a rigorous evaluation process. A Change Advisory Board (CAB) assesses significance, resource requirements, and potential effects. This helps prioritize changes based on value and urgency, ensuring only benefits-aligned changes proceed.",
            activities: [
              "Standardized categorization system",
              "Thorough impact assessments",
              "Defined resource allocation"
            ]
          },
          {
            title: "Change Approval",
            description: "Establishing a formalized vetting process.",
            longDescription: "Ensures only authorized and well-vetted changes proceed to implementation. The authority reviews evaluation results, considering compliance, business impact, and resource availability. It verifies that all prerequisites and documentation are in place before granting authorization.",
            activities: [
              "Establish a CAB with authorized decision-makers",
              "Define mandatory documentation (plans, risk assessments)",
              "Formalized workflow for obtaining approvals"
            ]
          },
          {
            title: "Implementation Control",
            description: "Controlled execution during low-impact periods.",
            longDescription: "Aims to ensure changes are implemented systematically while minimizing disruptions. It involves defining detailed implementation plans, scheduling during low-impact periods, and close monitoring. Validation checks confirm that the change functions as intended in production.",
            activities: [
              "Comprehensive step-by-step plans",
              "Post-implementation validation checks",
              "Well-defined back-out procedures"
            ]
          }
        ]
      }
    ]
  },
  {
    id: "5.04",
    title: "User Access Administration",
    description: "Managing and controlling access to organization's IS, fundamental for protecting sensitive information.",
    sections: [
      {
        title: "Access Management Types",
        content: `Core lifecycle management:
        • New User: Alignment with the principle of least privilege, granting only minimum necessary access.
        • Terminated User: Swift revocation to prevent unauthorized use and data breaches.
        • Transferred User: Adjustment of privileges to align with new roles and responsibilities.
        • Privileged User: Strict controls (MFA, SIEM monitoring) for administrators due to high impact.
        • Emergency Access: Controlled 'break-glass' procedures for immediate crisis response.`
      },
      {
        title: "Role-Based Access Control (RBAC)",
        content: "A structured approach where permissions are assigned based on organizational roles rather than individuals. This model streamlines granting and revoking access, reduces 'permissions creep', and allows for hierarchical role structures where higher-level roles inherit necessary permissions."
      },
      {
        title: "Relevant Risks",
        type: "grid",
        items: [
          { 
            title: "Unauthorized Access", 
            description: "Exposure of sensitive data to individuals.",
            longDescription: "Unauthorized access occurs when individuals access systems or data they are not allowed to view or use. This can lead to sensitive information being exposed, misused, or stolen, posing significant threats to the organization’s security and compliance status."
          },
          { 
            title: "Excessive Privileges", 
            description: "Misuse of data beyond job needs.",
            longDescription: "Users granted more access rights than necessary for their job functions (over-provisioning) can accidentally or deliberately misuse systems. This increases the risk of data breaches and non-compliance with the principle of least privilege."
          },
          { 
            title: "Inadequate Monitoring", 
            description: "Undetected inappropriate actions.",
            longDescription: "Without proper oversight, inappropriate or unauthorized user actions can go undetected. Robust monitoring tools and regular audits of user activities are essential to ensure IT systems are used securely and in compliance with policies."
          },
          { 
            title: "Ineffective Revocation", 
            description: "Former employees retaining access.",
            longDescription: "Failure to promptly revoke access when employees leave or move roles can leave systems vulnerable. Former employees might retain access, or overlapping permissions could create security gaps and hinder productivity."
          },
          { 
            title: "Weak Password Policies", 
            description: "Credential compromise risks.",
            longDescription: "Weak password management poses a significant risk. Simple or reused passwords can be easily compromised via brute-force or social engineering. Enforcing strong complexity, rotation, and MFA policies is vital to mitigate this threat."
          }
        ]
      },
      {
        title: "ITGC Objectives",
        type: "tabs",
        items: [
          {
            title: "Provisioning",
            description: "Accurate and prompt access matching job roles.",
            longDescription: "Ensures new user access is granted accurately, aligning with responsibilities. Utilizes systematic documentation and often IAM (Identity and Access Management) systems to automate creation and reduce human error or delays.",
            activities: ["Standardized request process", "IAM automation", "Regular provisioning audits"]
          },
          {
            title: "De-Provisioning",
            description: "Timely removal of access upon departure.",
            longDescription: "Focuses on secure and timely removal of rights for departing individuals. This is crucial for preventing 'zombie' accounts. Includes revoking both electronic and physical access credentials immediately upon status change.",
            activities: ["Comprehensive exit checklist", "Automated triggers from HR", "Periodic recertification reviews"]
          },
          {
            title: "Access Reviews",
            description: "Periodic validation of access appropriateness.",
            longDescription: "Scheduled assessments to identify and rectify discrepancies. Verification ensures individuals still require their assigned roles and that no unauthorized or conflicting combinations (SoD) have been accumulated over time.",
            activities: ["Workflow-driven review cycles", "Audit trails of review results", "Exception handling process"]
          }
        ]
      }
    ]
  },
  {
    id: "5.05",
    title: "IS Security Management",
    description: "Strategies, practices, and controls to protect IS from threats and vulnerabilities (CIA Triad).",
    sections: [
      {
        title: "Security Foundation",
        content: `Protecting Confidentiality, Integrity, and Availability:
        • Network Security: Firewalls (filtering), IDPS (blocking threats), and VPNs (encryption).
        • Data Security: Encryption algorithms (AES) for data-at-rest and protocols (SSL/TLS) for data-in-transit.
        • Security Governance: Defining roles, accountability, and aligning security with business objectives.
        • Training: Raising phishing awareness and fostering a human-centric security culture.`
      },
      {
        title: "Relevant Risks",
        type: "grid",
        items: [
          { 
            title: "Cyber Attacks", 
            description: "Hacking, phishing, and malware.",
            longDescription: "Cyber threats pose continuous risks to information systems. Attacks like hacking and phishing can result in unauthorized access to sensitive data, leading to breaches with severe legal, financial, and reputational repercussions."
          },
          { 
            title: "Data Loss", 
            description: "System failures or human errors.",
            longDescription: "Data loss and corruption can result from system failures, human errors, or deliberate sabotage. Loss of critical data disrupts operations and leads to significant losses, making robust backup and recovery strategies essential."
          },
          { 
            title: "Outdated Systems", 
            description: "Exploiting unpatched vulnerabilities.",
            longDescription: "Outdated software or systems are highly vulnerable to exploits. Regular patching and updates are essential to protect against known vulnerabilities and maintain a robust security posture against evolving threats."
          },
          { 
            title: "Social Engineering", 
            description: "Exploiting human psychology.",
            longDescription: "Social engineering attacks, such as phishing and pretexting, exploit human psychology rather than system flaws. Training employees to recognize and respond to these tactics is a crucial layer of defense."
          }
        ]
      },
      {
        title: "ITGC Controls",
        type: "tabs",
        items: [
          {
            title: "Network Control",
            description: "Safeguard infrastructure against unauthorized access.",
            longDescription: "Ensures network confidentiality and availability through firewalls, IDPS, and strict access control lists (ACLs). Regular reviews of configurations are necessary to allow only authorized traffic and prevent lateral movement in case of a breach.",
            activities: ["Firewall configuration reviews", "Monitor IDS alerts", "Network segmentation"]
          },
          {
            title: "Data Encryption",
            description: "Ensuring confidentiality via robust algorithms.",
            longDescription: "Protects sensitive data by making it unreadable without the correct key. Emphasizes encryption at rest (Full Disk Encryption) and in transit (SSL/TLS), alongside robust key management practices to secure, rotate, and store keys.",
            activities: ["Enforcing encryption policies", "Secure transfer protocols", "Full Disk Encryption (FDE)"]
          },
          {
            title: "Incident Response",
            description: "Structured process to detect and mitigate threats.",
            longDescription: "Establishes a plan for classification, containment, investigation, and communication when breaches occur. Regular drills and SIEM tool integration enhance the organization's ability to respond swiftly and minimize impact.",
            activities: ["Regular tabletop exercises", "SIEM real-time monitoring", "Incident logging and documentation"]
          }
        ]
      }
    ]
  }
];
