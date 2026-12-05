'use client';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCogs, faFileAlt, faPuzzlePiece,
  faChartLine, faUserShield, faUsers
 } from "@fortawesome/free-solid-svg-icons";


export default function FeatureSection() {
    
    const features = [
    {
      icon: faCogs,
      title: "Workflow Automation",
      description: "Automate repeatable tasks, approvals, and handoffs so teams can focus on higher-value public service and operations."
    },
    {
      icon: faChartLine,
      title: "Operational Dashboards",
      description: "Give leaders clearer visibility into programs, requests, staffing, compliance status, and service performance."
    },
    {
      icon: faUserShield,
      title: "Security Controls & Documentation",
      description: "Support role-based access, secure data handling, documentation, and alignment with regulated operating requirements."
    },
    {
      icon: faUsers,
      title: "Case & Request Tracking",
      description: "Track requests, cases, vendors, clients, and internal work from intake through completion with less manual follow-up."
    },
    {
      icon: faFileAlt,
      title: "Secure Document Handling",
      description: "Organize records, forms, approvals, and supporting documentation for teams with strict security and retention needs."
    },
    {
      icon: faPuzzlePiece,
      title: "Custom Toolkits by Mission",
      description: "Build practical modules for government, healthcare, legal, finance, and field operations without unnecessary clutter."
    },
  ];

  return (
    <>
        {/* Features Section */}
      <div id="features" className="container mx-auto text-center space-y-6 mt-20 ">
        {/** About Us pill */}
        <div className="inline-block px-4 py-1 border border-black rounded-full text-small text-black">
          Features
        </div>
        {/* Section Heading */}
        <h2 className="lg:text-6xl md:text-4xl text-3xl font-regular text-gray-900 max-w-3xl mx-auto">
        Practical Capabilities for Secure Operations
        </h2>
      </div>

      <div className="mx-auto mt-10 max-w-6xl px-6">

        <div className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="flex items-start gap-4 border-t border-slate-200 py-6 text-left"
            >
              <div className="pt-1 text-blue-800">
                <FontAwesomeIcon icon={feature.icon} className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="mb-2 text-lg font-semibold text-slate-950">{feature.title}</h3>
                <p className="text-sm leading-6 text-slate-700">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )

}
