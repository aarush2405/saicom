import generated from "./_generated.json";

/**
 * Brand partners and clients, with the logos supplied by the client.
 *
 * Names were read off the logo artwork — the source files carried no labels.
 * TODO(client): confirm "IOT" (c3) and "ACH CF" (c15); both logos are
 * initialisms with no expansion printed, so those two are best-effort.
 */

export type Partner = {
  slug: string;
  name: string;
  logo: string;
  width: number;
  height: number;
};

/** 28 manufacturer and distribution partners. */
export const brands = generated.brands as Partner[];

/** 16 client organisations. */
export const clients = generated.clients as Partner[];
