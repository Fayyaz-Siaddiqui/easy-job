import Layout from "@/components/layout/Layout";

export default function PrivacyPolicyPage() {
  return (
    <Layout
      headerStyle={3}
      footerStyle={3}
      breadcrumbTitle="Privacy Policy"
      breadcrumbTitleTwo="Transparent Data Governance & Security Practices"
    >
      <section className="sidebar-page-container">
        <div className="auto-container">
          <div className="blog-details-content">
            <div className="inner-box">
              <div className="text">
                <h2>Privacy Policy</h2>
                <p>
                  Eazy Recruitz respects your privacy. This page explains how we handle information shared through our website, contact forms, job applications, and related recruitment services.
                </p>
                <h3>Information We Collect</h3>
                <p>
                  We may collect your name, email address, phone number, resume details, employment history, and any information you choose to submit when contacting us or applying for a role.
                </p>
                <h3>How We Use Information</h3>
                <p>
                  We use submitted information to respond to inquiries, process job applications, match candidates with opportunities, support employers, and improve our services.
                </p>
                <h3>Information Sharing</h3>
                <p>
                  We may share relevant candidate information with hiring partners when needed for recruitment purposes. We do not sell personal information.
                </p>
                <h3>Data Security</h3>
                <p>
                  We use reasonable safeguards to protect submitted information, but no online transmission or storage method can be guaranteed completely secure.
                </p>
                <h3>Contact</h3>
                <p>
                  For privacy questions or requests, please contact us through the website contact page.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
