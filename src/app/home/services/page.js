"use client";
import Navbar from "../../ui/Navbar";
import Header from "../../ui/Header";
import Footer from "../../ui/Footer";
import Image from "next/image";

export default function Services() {
  const services = [
    {
      title: "Income Tax",
      image: "/images/income-tax.jpg",
      desc: "Professional income tax preparation for individuals and businesses with guaranteed accuracy and compliance.",
    },
    {
      title: "E-File",
      image: "/images/e-file.jpg",
      desc: "Fast and secure electronic tax filing to ensure your returns are submitted efficiently and on time.",
    },
    {
      title: "ITIN",
      image: "/images/itin.jpg",
      desc: "Helping non-residents and others obtain or renew Individual Taxpayer Identification Numbers with ease.",
    },
    {
      title: "Live Scan Fingerprints",
      image: "/images/fingerprint.jpg",
      desc: "Digital fingerprinting services for background checks, employment, and licensing — quick and reliable.",
    },
    {
      title: "Payroll",
      image: "/images/payroll.jpg",
      desc: "End-to-end payroll management solutions that keep your team paid accurately and on schedule.",
    },
    {
      title: "Accounting",
      image: "/images/accounting.jpg",
      desc: "Comprehensive accounting services tailored to your business goals and financial health.",
    },
    {
      title: "Bookkeeping",
      image: "/images/bookkeeping.jpg",
      desc: "Accurate bookkeeping that gives you a clear picture of your company’s financial performance.",
    },
    {
      title: "Photocopies",
      image: "/images/photocopy.jpg",
      desc: "Convenient in-office photocopying services for all your document duplication needs.",
    },
    {
      title: "Faxing",
      image: "/images/faxing.jpg",
      desc: "Reliable faxing services for sending and receiving important business and personal documents securely.",
    },
  ];

  return (
    <div>
      <Navbar />
      <Header
        title="Our Services"
        breadcrumb="Services"
        image="/images/hero2.jpg"
        animateOnMount
      />

      <main className="pt-24 pb-24 max-w-6xl mx-auto px-4">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {services.map((srv, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all group"
            >
              <div className="relative w-full h-52">
                <Image
                  src={srv.image}
                  alt={srv.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-lg mb-2 text-gray-800">
                  {srv.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{srv.desc}</p>
                <a
                  href="#"
                  className="inline-block text-yellow-500 hover:text-yellow-600 font-medium hover:underline"
                >
                  Read More →
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
