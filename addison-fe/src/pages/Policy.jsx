import React from "react";
import {
  Shield,
  Mail,
  MapPin,
  Phone,
  Scale,
  Lock,
  Eye,
  Clock,
} from "lucide-react";

const PrivacyPolicy = () => {
  const sections = [
    { id: "intro", title: "Introduction" },
    { id: "controllers", title: "Controllers Contact" },
    { id: "data-collection", title: "Information Collection" },
    { id: "lawful-basis", title: "Lawful Basis" },
    { id: "usage", title: "How We Use Data" },
    { id: "sharing", title: "Sharing Information" },
    { id: "rights", title: "Your Rights" },
    { id: "complaints", title: "Complaints" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans text-gray-800">
      <div className="max-w-5xl mx-auto mt-20">
        {/* Header Section */}
        <header className="bg-white rounded-t-2xl shadow-sm p-8 border-b border-gray-100">
          <div className="flex items-center gap-3 mb-4 text-blue-600">
            <Shield size={32} />
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Privacy Policy Notice
            </h1>
          </div>
          <p className="text-gray-500">Last updated: January 2026</p>
          <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-blue-800">
            <strong>ALG Transport and Logistics</strong> is committed to
            protecting your privacy. This policy explains how we process
            personal data for employees, service users, drivers, and website
            visitors.
          </div>
        </header>

        <div className="flex flex-col md:flex-row gap-8 mt-8">
          {/* Sidebar Navigation - Hidden on mobile */}
          <aside className="hidden md:block w-64 shrink-0">
            <nav className="sticky top-8 space-y-1">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block px-4 py-2 text-sm font-medium text-gray-600 hover:bg-white hover:text-blue-600 rounded-md transition-colors"
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 bg-white rounded-2xl shadow-sm p-8 space-y-12">
            {/* Introduction */}
            <section id="intro">
              <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                <Scale className="text-blue-500" size={24} /> 1. Entity
                Information
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="border rounded-xl p-4">
                  <p className="font-bold text-gray-900">
                    ALG Transport and Logistics Ltd
                  </p>
                  <p className="text-sm">Reg No: CS104112012</p>
                  <p className="text-sm">TIN: C0001136429</p>
                </div>
                <div className="border rounded-xl p-4 flex items-start gap-2">
                  <MapPin size={18} className="mt-1 text-gray-400" />
                  <p className="text-sm italic">
                    19 Chemu road, Banana inn, Dansoman, Ghana.
                  </p>
                </div>
              </div>
            </section>

            <hr className="border-gray-100" />

            {/* Controllers */}
            <section id="controllers">
              <h2 className="text-xl font-bold mb-4">
                Controllers Contact Information
              </h2>
              <div className="bg-gray-50 p-6 rounded-xl space-y-3">
                <p>You can contact our Data Protection Officer via:</p>
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-blue-600" />
                  <span className="font-medium">
                    info@algtransportandlogistics.com
                  </span>
                </div>
              </div>
            </section>

            {/* Types of Information */}
            <section id="data-collection" className="space-y-6">
              <h2 className="text-2xl font-semibold flex items-center gap-2 text-gray-900">
                <Eye className="text-blue-500" size={24} /> Information We
                Collect
              </h2>

              <div className="space-y-4">
                <h3 className="font-bold text-lg text-blue-700">For Drivers</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 list-disc pl-5 text-sm">
                  <li>Identity (Ghana Card, License, Photograph)</li>
                  <li>GPS location and vehicle telematics</li>
                  <li>Financial data (TIN, Bank details)</li>
                  <li>CCTV footage (No audio)</li>
                  <li>Criminal record/background checks</li>
                </ul>

                <h3 className="font-bold text-lg text-blue-700 mt-4">
                  For Website/App Users
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 list-disc pl-5 text-sm">
                  <li>IP Address & Device UUID</li>
                  <li>Browser type & OS versions</li>
                  <li>Contact details (Name, Email, Phone)</li>
                </ul>
              </div>
            </section>

            {/* Lawful Basis */}
            <section id="lawful-basis">
              <h2 className="text-xl font-bold mb-4">
                The Lawful Basis for Processing
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Contract",
                  "Consent",
                  "Legitimate Interests",
                  "Legal Obligation",
                ].map((basis) => (
                  <div
                    key={basis}
                    className="p-3 border rounded-lg bg-blue-50/50 text-blue-900 font-medium"
                  >
                    • {basis}
                  </div>
                ))}
              </div>
            </section>

            {/* Rights */}
            <section id="rights">
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Lock className="text-blue-500" size={24} /> Your Rights as a
                Data Subject
              </h2>
              <div className="grid gap-4 text-sm">
                {[
                  {
                    title: "Access",
                    desc: "Request a copy of your personal data.",
                  },
                  {
                    title: "Correction",
                    desc: "Update inaccurate or incomplete info.",
                  },
                  {
                    title: "Erasure",
                    desc: "Request deletion under certain conditions.",
                  },
                  {
                    title: "Portability",
                    desc: "Transfer your data to another controller.",
                  },
                  {
                    title: "Objection",
                    desc: "Object to processing based on legitimate interests.",
                  },
                ].map((right) => (
                  <div
                    key={right.title}
                    className="flex gap-4 p-4 border-l-4 border-blue-500 bg-gray-50"
                  >
                    <span className="font-bold w-24 shrink-0">
                      {right.title}
                    </span>
                    <span className="text-gray-600">{right.desc}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Security Note */}
            <section className="bg-yellow-50 p-6 rounded-xl border border-yellow-100 italic text-sm">
              <div className="flex gap-3">
                <Clock className="text-yellow-600 shrink-0" size={20} />
                <p>
                  <strong>Data Retention:</strong> We store your data only as
                  long as necessary for legal, regulatory, or business needs.
                  This includes financial reporting and maintaining active
                  account relationships.
                </p>
              </div>
            </section>

            {/* Complaints */}
            <section
              id="complaints"
              className="bg-red-50 p-6 rounded-xl border border-red-100"
            >
              <h2 className="text-xl font-bold text-red-900 mb-2">
                Complaints
              </h2>
              <p className="text-sm text-red-800 mb-4">
                If you are not satisfied with our response, you have the right
                to contact the National Communications Authority (NCA):
              </p>
              <div className="space-y-1 text-sm font-medium">
                <p className="flex items-center gap-2">
                  <Phone size={14} /> +233 (0)302 776621
                </p>
                <p className="flex items-center gap-2">
                  <Mail size={14} /> info@nca.org.gh
                </p>
              </div>
            </section>
          </main>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-500 text-sm pb-12">
          <p>
            © 2026 ALG Transport and Logistics Limited. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
