/**
 * About page copy.
 *
 * The `welcome` and `whySaicom` blocks below are the client's own words,
 * reproduced verbatim from saicom.co.in and supplied directly by the client.
 * Do not rewrite them without sign-off — including the "21 years" figure,
 * which is theirs.
 */

export const about = {
  eyebrow: "About us",
  title: ["Welcome to", "SAICOM."],

  /** Verbatim. Displayed as the two pull-quotes under the title. */
  mottos: [
    "Security is our responsibility",
    "Customer satisfaction is our motto",
  ],

  /** Verbatim. */
  welcome: [
    "SAICOM Technologies (SAICOM), one of the fastest rising Sales & Service organization was established in the field of Telecommunications. Further we expertise ourselves in Electronic Security & IP Systems, Fire & Safety Solutions, Home and Office Automation Systems and many more. Since inception our aim was to be a “COMPLETE” solution provider for a wide range of Products & Services that best meets the security demands.",
    "Saicom provides a wide range of Electronic Security Systems, Telecommunications Systems, Work & Home Automation, Fire & Safety Solutions, IT Products, and many more. We have a notable experience in meeting the technical needs of our customers and truly believe that our strong technical knowledge and experience for the same leads us to a ever-lasting customer satisfaction and Repeated Referral Business.",
  ],

  /** Verbatim, split into a heading and body for layout. */
  whySaicom: [
    {
      heading: "Value for money",
      body: "As a professional company with an experience of 21 years, we understand the value for money as well as the importance for prompt, reliable & qualitative services for today's necessities.",
    },
    {
      heading: "Systems that fit the budget",
      body: "We offer easy to use Systems & Solutions that fits in the most flexible Budget.",
    },
    {
      heading: "Sales that advise, not push",
      body: "We have a team of Sales Professionals whose job is not just to sell but to help the customer to go for the right, economical & best products as per their current & future requirement.",
    },
    {
      heading: "Our own engineers",
      body: "The organization is backed by a Team of competent well trained Engineers, Technicians & Customer Care Support personnel to provide prompt & instant service facilities.",
    },
    {
      heading: "Current with the technology",
      body: "Our engineers are in constant touch with the latest Technology Keeping Abreast of New Developments and implement the required changes as and when required. Thus we can cater to any demanding situation of our Customer.",
    },
    {
      heading: "Rapport built on service",
      body: "The organization has built up an excellent rapport with its clients by providing satisfactory installations and Prompt after Sales Service Support.",
    },
  ],

  /**
   * Company record. Sourced from the company's GST-verified IndiaMART profile
   * and the registration marks carried on the current site's footer.
   */
  record: [
    { term: "Established", detail: "2005" },
    { term: "Legal status", detail: "Proprietorship" },
    { term: "Proprietor", detail: "R. Nalavade" },
    { term: "Headquarters", detail: "Mulund (E), Mumbai" },
    { term: "GST registered", detail: "2017" },
    { term: "Registrations", detail: "MSME · BNI member" },
  ],
} as const;
