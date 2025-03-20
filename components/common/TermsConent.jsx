import { Tab, Tabs, TabList, TabPanel } from "react-tabs";

const TermsConent = () => {
  return (
    <Tabs>
      <div className="row y-gap-30">
        <div className="col-lg-3">
          <div className="px-30 py-30 rounded-4 border-light">
            <TabList className="tabs__controls row y-gap-10 js-tabs-controls">
              <Tab className="col-12 tabs__button js-tabs-button">
                General Terms of Use
              </Tab>
              <Tab className="col-12 tabs__button js-tabs-button">
                Privacy policy
              </Tab>
              {/* <Tab className="col-12 tabs__button js-tabs-button">
                Cookie Policy
              </Tab>
              <Tab className="col-12 tabs__button js-tabs-button">
                Best Price Guarantee
              </Tab> */}
            </TabList>
          </div>
        </div>
        {/* End .col-lg-3 */}

        <div className="col-lg-9">
          <TabPanel>
            <h1 className="text-30 fw-600 mb-15">General Terms of Use</h1>
            Booking Engine Terms and Conditions of Use of Boardzie.com
            <br />
            <h2 className="text-16 fw-500">1. Introduction</h2>
            This booking engine is powered by Boardzie.com’s technology and
            allows you to use Boardzie.com’s platform to book billboard
            advertising space from third-party suppliers ("Billboard
            Providers"). Please read these **Boardzie.com** booking engine Terms
            and Conditions of Use ("Booking Conditions") carefully as they apply
            to the entire contents of this booking engine. By using any part of
            this booking engine, you indicate your acceptance of these **Booking
            Conditions** (regardless of whether or not you choose to register
            with us or book advertising space) and you agree (i) to conduct your
            use of this booking engine in accordance with the Booking Conditions
            and (ii) that the Booking Conditions constitute a legal agreement
            between **Boardzie.com** and you. If you do not accept and/or do not
            agree to be bound by these Booking Conditions, do not use and/or
            immediately cease using this booking engine. By using this booking
            engine, you acknowledge that all information including, but not
            limited to, details about advertising spaces, Billboard Providers,
            pricing, and availability may include inaccuracies and/or
            typographical errors, and **Boardzie.com** will not be liable for
            any such inaccuracies or errors. **Boardzie.com** may, at its
            absolute discretion, amend these **Booking Conditions** at any time
            by updating this posting. Certain provisions of these **Booking
            Conditions** may be superseded by expressly designated legal notices
            or terms located on the website. These **Booking Conditions** also
            apply to all bookings made through **Boardzie.com’s** Customer
            Support and will be emailed to you if you make a booking via phone.
            <br />
            <h2 className="text-16 fw-500">2. Information About Us</h2>
            This booking engine is operated by **Boardzie.com**, an online
            marketplace for billboard rentals ("Boardzie", "we", "us", or
            "our"). **Boardzie.com** facilitates billboard bookings by
            introducing you to Billboard Providers and earns a commission for
            doing so. **Boardzie.com** does not own or operate any billboards
            and is not a Billboard Provider. Your contract for billboard
            advertising ("Advertising Agreement") will be between you and the
            **Billboard Provider**, with **Boardzie.com** acting solely as an
            intermediary. **Boardzie.com** makes no warranty or representation
            in relation to any Billboard Provider and/or any advertising space
            offered. The **Billboard Provider** is solely responsible for
            providing the booked advertising space.
            <br />
            <h2 className="text-16 fw-500">3. Fees and Charges</h2>
            The accuracy of any price quoted for billboard rentals through this
            booking engine depends on the booking information you provide,
            including but not limited to the location, duration, and size of the
            billboard. Additional fees may apply depending on the Billboard
            Provider's pricing policies.
            <br />
            <h2 className="text-16 fw-500">4. Service Access</h2>
            While **Boardzie.com** endeavors to ensure that the booking engine
            is available 24/7, we will not be liable if, for any reason, the
            booking engine is unavailable at any time. Access may be suspended
            temporarily and without notice in the case of system failures,
            maintenance, or for reasons beyond **Boardzie.com’s** control.
            <br />
            <h2 className="text-16 fw-500">5. Booking Conditions</h2>
            Please read the following conditions that apply to bookings made
            through **Boardzie.com**.
            <br />
            <h2 className="text-16 fw-500">6. Making a Booking</h2>
            When booking billboard advertising through **Boardzie.com**, you
            must provide accurate and complete information. The available
            booking payment models are as follows:
            <br />
            <h2 className="text-16 fw-500">7. Payment Models</h2>
            You may be required to make a payment using one of the following
            models: 1. **Deposit Payment:** You pay a booking deposit at the
            time of booking and the remaining balance is paid directly to the
            Billboard Provider before the ad is displayed. 2. **Full Advance
            Payment:** You pay the full amount at the time of booking, covering
            the entire billboard rental duration. 3. **Post-Payment:** In some
            cases, you may not be required to make a payment at the time of
            booking, and the full amount is paid later, based on the terms
            agreed with the Billboard Provider. Any extra services requested,
            such as custom graphics, illumination, or extensions, will be billed
            separately by the **Billboard Provider**.
            <br />
            <h2 className="text-16 fw-500">8. Cancellations & Refunds</h2>
            Cancellation and refund policies vary depending on the **Billboard
            Provider**. It is your responsibility to review the cancellation
            terms before confirming a booking. **Boardzie.com** does not
            guarantee refunds once a booking is confirmed.
            <br />
            <h2 className="text-16 fw-500">9. Liability</h2>
            **Boardzie.com** acts only as a facilitator between advertisers and
            billboard providers. We are not responsible for: - Any disputes
            between you and the **Billboard Provider**. - Any changes in pricing
            or availability after booking confirmation. - Any errors, omissions,
            or inaccuracies in billboard listing information.
            <br />
            <h2 className="text-16 fw-500">10. Governing Law</h2>
            These **Booking Conditions** are governed by and construed in
            accordance with the laws of the jurisdiction in which
            **Boardzie.com** operates. Any disputes shall be resolved in the
            appropriate legal courts. By proceeding with a booking on
            **Boardzie.com**, you acknowledge that you have read, understood,
            and agreed to these **Terms & Conditions**.
          </TabPanel>
          {/* End  Privacy policy */}

          <TabPanel>
            <div className="tabs__content js-tabs-content" data-aos="fade">
              <h1 className="text-30 fw-600 mb-15">Privacy Policy</h1>
              Effective Date: [Insert Date] At **Boardzie.com**, we value your
              privacy and are committed to protecting your personal data. This
              **Privacy Policy** explains how we collect, use, and safeguard
              your information when you use our website and services.
              <br />
              <h2 className="text-16 fw-500">1. Information We Collect</h2>
              We may collect and process the following types of information:
              <strong>1.1 Personal Information:</strong>- Name, email address,
              phone number, and billing details when you create an account or
              make a booking. - Business details if you register as a
              **Billboard Provider**.
              <strong>1.2 Transaction Information:</strong>- Details of
              billboard bookings, payments, and invoices.
              <strong>1.3 Technical Data:</strong>- IP address, browser type,
              operating system, and usage data collected via cookies.
              <strong>1.4 Communication Data:</strong>
              - Any emails, messages, or support requests sent to
              **Boardzie.com**.
              <br />
              <h2 className="text-16 fw-500">2. How We Use Your Information</h2>
              We use your information for the following purposes: - **To provide
              our services**: Process bookings, payments, and account
              management. - **To improve user experience**: Analyze website
              performance and personalize content. - **To communicate with
              you**: Send booking confirmations, service updates, and customer
              support responses. - **For legal and security reasons**: Prevent
              fraud, comply with legal obligations, and enforce our policies.
              <br />
              <h2 className="text-16 fw-500">3. Sharing Your Information</h2>
              We do not sell or rent your personal data. However, we may share
              your information with: - **Billboard Providers**: To confirm and
              manage your bookings. - **Payment Processors**: To facilitate
              secure transactions. - **Legal Authorities**: If required by law
              or to protect our rights.
              <br />
              <h2 className="text-16 fw-500">4. Data Security</h2>
              We implement security measures to protect your data, including
              encryption and secure server storage. However, no online system is
              100% secure, and we cannot guarantee absolute security.
              <br />
              <h2 className="text-16 fw-500">
                5. Cookies & Tracking Technologies
              </h2>
              We use cookies to enhance your experience on **Boardzie.com**. You
              can control cookies through your browser settings. Disabling
              cookies may affect website functionality.
              <br />
              <h2 className="text-16 fw-500">6. Your Rights</h2>
              You have the right to: - Access your personal data. - Request
              correction or deletion of your information. - Opt-out of marketing
              communications. - Withdraw consent for data processing. To
              exercise these rights, contact us at **[Insert Contact Email]**.
              <br />
              <h2 className="text-16 fw-500">7. Third-Party Links</h2>
              Our website may contain links to third-party websites. We are not
              responsible for their privacy policies or practices.
              <br />
              <h2 className="text-16 fw-500">8. Changes to This Policy</h2>
              We may update this **Privacy Policy** from time to time. Changes
              will be posted on this page with the updated effective date.
              <br />
              <h2 className="text-16 fw-500">9. Contact Us</h2>
              If you have any questions about this **Privacy Policy**, please
              contact us at: **Boardzie.com** Email: [Insert Contact Email]
              Phone: [Insert Contact Number] By using **Boardzie.com**, you
              agree to this **Privacy Policy**.
            </div>
          </TabPanel>
          {/* End  Cookie Policy */}

          {/* <TabPanel>
            <div className="tabs__content js-tabs-content" data-aos="fade">
              <h1 className="text-30 fw-600 mb-15"> Best Price Guarantee</h1>
              <br/><h2 className="text-16 fw-500">1. Your Agreement</h2>
              <p className="text-15 text-dark-1 mt-5">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry&apos;s standard
                dummy text ever since the 1500s, when an unknown printer took a
                galley of type and scrambled it to make a type specimen book. It
                has survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
                <br />
                <br />
                It was popularised in the 1960s with the release of Letraset
                sheets containing Lorem Ipsum passages, and more recently with
                desktop publishing software like Aldus PageMaker including
                versions of Lorem Ipsum.
              </p>
              <br/><h2 className="text-16 fw-500 mt-35">
                2. Change of Terms of Use
              </h2>
              <p className="text-15 text-dark-1 mt-5">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry&apos;s standard
                dummy text ever since the 1500s, when an unknown printer took a
                galley of type and scrambled it to make a type specimen book. It
                has survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
                <br />
                <br />
                It was popularised in the 1960s with the release of Letraset
                sheets containing Lorem Ipsum passages, and more recently with
                desktop publishing software like Aldus PageMaker including
                versions of Lorem Ipsum.
              </p>
              <br/><h2 className="text-16 fw-500 mt-35">
                3. Access and Use of the Services
              </h2>
              <p className="text-15 text-dark-1 mt-5">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry&apos;s standard
                dummy text ever since the 1500s, when an unknown printer took a
                galley of type and scrambled it to make a type specimen book. It
                has survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
                <br />
                <br />
                It was popularised in the 1960s with the release of Letraset
                sheets containing Lorem Ipsum passages, and more recently with
                desktop publishing software like Aldus PageMaker including
                versions of Lorem Ipsum.
              </p>
            </div>
          </TabPanel> */}
          {/* End  Best Price Guarantee */}
        </div>
        {/* End col-lg-9 */}
      </div>
    </Tabs>
  );
};

export default TermsConent;
