/**
 * How a job runs. Kept to steps that follow from the services Saicom lists.
 * Response times, project counts and testimonials are left out until the
 * client supplies real ones. TODO(client)
 */
export const steps = [
  { title: "Survey", body: "We walk the site and note what needs covering, what is already there and where cables can run." },
  { title: "Specify", body: "A device list chosen for the requirement and the budget, with room for what comes next." },
  { title: "Install", body: "Cabling, mounting, configuration and a demonstration for the people who will use it." },
  { title: "Maintain", body: "An annual contract, call-basis visits or a rental arrangement, whichever suits you." },
] as const;
