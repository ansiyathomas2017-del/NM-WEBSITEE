import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./CompanyPage.css";

const aboutValues = [
  {
    title: "Precision over noise",
    text: "Every cut, curve, and camera opening is treated like a product detail that deserves attention, not an afterthought.",
  },
  {
    title: "Protection with taste",
    text: "We care just as much about how a product feels in hand and sits on a desk as we do about durability and fit.",
  },
  {
    title: "Simple buying decisions",
    text: "Collections, filters, and product language are shaped to help people choose quickly without second-guessing compatibility.",
  },
];

const pages = {
  about: {
    eyebrow: "About HorizontalB",
    title: "We make everyday tech feel personal.",
    intro: "",
    sections: [
      {
        title: "What we care about",
        text: "Every product is built around precise fit, durable materials, and a clean visual finish. The goal is simple: protection that looks intentional, not bulky.",
      },
      {
        title: "How we work",
        text: "We focus on device-specific details, tested materials, and straightforward shopping flows so customers can find the right match quickly.",
      },
      {
        title: "Why it matters",
        text: "A phone, laptop, camera, or console is part of someone's daily rhythm. We help make that gear easier to protect and more enjoyable to use.",
      },
      ...aboutValues,
    ],
  },
  careers: {
    eyebrow: "Careers",
    title: "Build the next layer of device customization.",
    intro: "We are growing a team across design, operations, customer experience, and product merchandising.",
    sections: [
      {
        title: "Open roles",
        text: "Current openings will be posted here soon. We look for people who enjoy careful execution, good taste, and practical problem solving.",
      },
      {
        title: "How we hire",
        text: "Our hiring process is direct and role-specific, with a focus on real work samples, communication, and ownership.",
      },
      {
        title: "Send interest",
        text: "For career enquiries, contact the team with your portfolio, resume, or examples of work relevant to the role you want.",
      },
    ],
  },
  privacy: {
    eyebrow: "Privacy Policy",
    title: "Privacy Policy",
    intro: "",
    sections: [
      {
        title: "Information We Collect",
        text: "We may collect personal information such as your name, email address, phone number, billing and shipping address, payment-related details, and order history. We may also collect technical information such as IP address, browser type, device information, and website usage data.",
      },
      {
        title: "How We Use Your Information",
        text: "We use your information to process orders, provide customer support, send order and shipping updates, improve our website and services, prevent fraud or misuse, and communicate important service-related information.",
      },
      {
        title: "Cookies and Usage Data",
        text: "Our website may use cookies and similar technologies to remember preferences, improve performance, understand visitor activity, and support a smoother shopping experience. You can control cookies through your browser settings.",
      },
      {
        title: "Sharing of Information",
        text: "We may share necessary information with trusted service providers such as payment processors, delivery partners, analytics providers, and support tools only to the extent needed to operate our business and fulfill customer orders.",
      },
      {
        title: "Data Security",
        text: "We take reasonable administrative, technical, and organizational steps to protect your personal information. While no online system can be guaranteed fully secure, we work to safeguard the information you provide.",
      },
      {
        title: "Your Rights and Choices",
        text: "You may contact us to request access to your personal information, correction of inaccurate details, or deletion of eligible data, subject to legal, accounting, fraud-prevention, and order record requirements.",
      },
      {
        title: "Policy Updates",
        text: "We may update this Privacy Policy from time to time to reflect changes in our business, legal requirements, or website features. Updated versions will be posted on this page with the latest effective date.",
      },
      {
        title: "Contact Us",
        text: "If you have any questions about this Privacy Policy or how your information is handled, please contact HorizontalB customer support through the website contact options.",
      },
    ],
  },
  terms: {
    eyebrow: "Terms of Service",
    title: "Simple terms for using the store.",
    intro: "",
    sections: [
      {
        title: "Orders and availability",
        text: "Product availability, pricing, and delivery estimates may change. Orders are confirmed only after checkout is completed successfully.",
      },
      {
        title: "Product use",
        text: "Installation and use of skins, protectors, and accessories should follow product guidance. Damage caused by misuse is not covered.",
      },
      {
        title: "Returns and support",
        text: "Return eligibility depends on the product type, condition, and order status. Contact support for help with order issues.",
      },
    ],
  },
};

export default function CompanyPage({ page }) {
  const content = pages[page] || pages.about;

  return (
    <div className="company-page">
      <Header />
      <main className="company-main">
        <>
          <section className="company-hero company-hero-centered">
            <h1>{content.title}</h1>
            {content.intro ? <p>{content.intro}</p> : null}
          </section>

          <section className="company-content" aria-label={content.eyebrow}>
            {content.sections.map((section) => (
              <article className="company-panel" key={section.title}>
                <h2>{section.title}</h2>
                <p>{section.text}</p>
              </article>
            ))}
          </section>
        </>
      </main>
      <Footer />
    </div>
  );
}

