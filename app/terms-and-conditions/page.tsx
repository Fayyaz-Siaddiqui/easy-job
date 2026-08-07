import Layout from "@/components/layout/Layout";

export default function TermsAndConditionsPage() {
  return (
    <Layout
      headerStyle={3}
      footerStyle={3}
      breadcrumbTitle="Terms & Conditions"
      breadcrumbTitleTwo="Guidelines, User Agreements & Platform Usage Standards"
    >
      <section className="sidebar-page-container">
        <div className="auto-container">
          <div className="blog-details-content">
            <div className="inner-box">
              <div className="text">
                <h2>Terms & Conditions</h2>
                <p>
                  By using the Eazy Recruitz website, you agree to these terms and conditions. If you do not agree, please do not use the website.
                </p>
                <h3>Use of Website</h3>
                <p>
                  You agree to use this website only for lawful purposes and to provide accurate information when submitting forms, applications, or inquiries.
                </p>
                <h3>Recruitment Services</h3>
                <p>
                  Job listings, application outcomes, employer responses, and placement decisions may change at any time. Submitting an application does not guarantee employment.
                </p>
                <h3>Website Content</h3>
                <p>
                  Content on this website is provided for general information. We may update, remove, or change content without prior notice.
                </p>
                <h3>Limitation of Liability</h3>
                <p>
                  Eazy Recruitz is not responsible for losses arising from website use, unavailable services, third-party links, or reliance on general website information.
                </p>
                <h3>Contact</h3>
                <p>
                  For questions about these terms, please contact us through the website contact page.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
