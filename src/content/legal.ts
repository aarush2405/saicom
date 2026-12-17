/**
 * Privacy policy and terms of use.
 *
 * These are drafted to describe what this website actually does — a static site
 * with an enquiry form that is emailed to the Saicom inbox, a Google Maps embed,
 * and no analytics or advertising trackers at time of writing.
 *
 * TODO(client): have both reviewed by your legal adviser before launch, and
 * revisit the moment you add analytics (PRD §25), a CRM integration, or
 * store enquiries — each of those changes what you must disclose.
 */

export type LegalSection = { heading: string; body: string[] };

/** ISO date the documents were last substantively changed. */
export const LEGAL_UPDATED = "2026-12-17";

export const privacy: LegalSection[] = [
  {
    heading: "Who we are",
    body: [
      "Saicom Technologies is a proprietorship registered in Mumbai, Maharashtra, India, supplying and servicing electronic security, telecommunications, automation and IT systems. In this policy, “we”, “us” and “our” refer to Saicom Technologies.",
      "For any question about this policy or about information we hold, contact us on info@saicom.co.in or +91 80808 05657.",
    ],
  },
  {
    heading: "What this website collects",
    body: [
      "This website does not require you to create an account and does not ask for payment details.",
      "If you complete the enquiry form, the details you type — your name, phone number, email address, area of interest, site location and message — are sent by this website to our email inbox. The website itself does not keep a copy. If sending fails, you can send the same message yourself from WhatsApp or your email application.",
      "If you contact us by telephone, WhatsApp or email, we receive whatever you choose to tell us through that channel.",
    ],
  },
  {
    heading: "How we use it",
    body: [
      "We use the details you give us solely to respond to your enquiry: to understand the requirement, to prepare a specification or quotation, to arrange a site survey, and to provide service and support afterwards.",
      "We do not sell your information. We do not share it with anyone for marketing purposes.",
      "Where a manufacturer or supplier must be involved to fulfil a warranty claim or source a part, we share only what that specific task requires.",
    ],
  },
  {
    heading: "How long we keep it",
    body: [
      "Enquiries that do not proceed are kept only as long as is useful to follow up. You can ask us to delete yours at any time.",
      "Where you become a client, we retain project, installation and service records for as long as we support the installation and for as long as tax and statutory records require thereafter.",
    ],
  },
  {
    heading: "Cookies and analytics",
    body: [
      "This website does not set advertising cookies and does not run analytics or tracking scripts at the time of writing.",
      "The contact page can show a Google map of our office. It loads only if you press “Show map”. From then on Google may set its own cookies and receive your IP address, under Google's privacy policy rather than ours. The address is printed on the same page if you would rather not load it.",
      "If we add analytics in future, this policy will be updated before it goes live.",
    ],
  },
  {
    heading: "Third parties",
    body: [
      "This website is hosted by a third-party hosting provider, which processes standard server request information in order to serve pages to you and to pass on your enquiry. To limit misuse, the enquiry form holds your IP address in memory for about an hour.",
      "Our email is provided by Google, which processes the enquiries we receive on our behalf.",
      "Choosing to send an enquiry via WhatsApp passes your message to WhatsApp under its own terms. Choosing to send it by email passes it to your email provider under theirs.",
    ],
  },
  {
    heading: "Your rights",
    body: [
      "You may ask us what information we hold about you, ask us to correct it if it is wrong, or ask us to delete it where we are not required to keep it. Write to info@saicom.co.in and we will respond.",
      "You may also ask us to stop contacting you at any time, and we will.",
    ],
  },
  {
    heading: "Security",
    body: [
      "We take reasonable technical and organisational measures to protect the information we hold. No transmission over the internet can be guaranteed completely secure, and any transmission is at your own risk.",
      "Please do not send passwords, system credentials or camera login details by email or WhatsApp. If we need them for a service task, we will arrange a secure means.",
    ],
  },
  {
    heading: "Changes",
    body: [
      "We may update this policy from time to time. The date at the top of this page shows when it was last changed.",
    ],
  },
];

export const terms: LegalSection[] = [
  {
    heading: "About these terms",
    body: [
      "These terms govern your use of this website. By using the site you accept them. They do not govern the supply of goods or services, which is dealt with in the quotation, purchase order and contract agreed between us for a specific engagement.",
    ],
  },
  {
    heading: "Information on this site",
    body: [
      "Product names, categories and images on this website describe the range Saicom Technologies supplies. Specifications, models and configurations vary and are confirmed at the point of quotation, not by this website.",
      "Nothing on this website is an offer to sell at a stated price. No prices are published here. A binding offer arises only from a written quotation issued by us.",
      "We take care to keep the information accurate but do not warrant that it is complete, current or error-free.",
    ],
  },
  {
    heading: "Enquiries",
    body: [
      "Submitting an enquiry through this website, by WhatsApp, by email or by telephone creates no contract and no obligation on either side. It is a request for us to respond.",
      "Please do not send confidential information through the enquiry form. If a matter is sensitive, tell us and we will arrange an appropriate means of exchanging it.",
    ],
  },
  {
    heading: "Intellectual property",
    body: [
      "The design, text, layout and code of this website belong to Saicom Technologies or its licensors.",
      "Manufacturer names, logos and product images are the property of their respective owners and appear here to identify the equipment we supply and service. Their appearance does not imply that those manufacturers endorse this website.",
    ],
  },
  {
    heading: "Links to other sites",
    body: [
      "Where this site links to a third party — a manufacturer, a mapping service, a messaging service — we are not responsible for that site's content, availability or practices. Following such a link is at your own discretion.",
    ],
  },
  {
    heading: "Liability",
    body: [
      "This website is provided on an “as is” basis. To the extent permitted by law, we exclude liability for any loss arising from reliance on information published here, as distinct from advice given to you directly in the course of an engagement.",
      "Nothing in these terms limits liability that cannot be limited by law.",
    ],
  },
  {
    heading: "Governing law",
    body: [
      "These terms are governed by the laws of India. The courts at Mumbai, Maharashtra shall have jurisdiction in respect of any dispute arising from use of this website.",
    ],
  },
  {
    heading: "Contact",
    body: [
      "Questions about these terms may be sent to info@saicom.co.in, or by post to the office address published on our contact page.",
    ],
  },
];
