export type Supplier = {
  name: string;
  status: "Open" | "Closed" | "Check with supplier";
  how: string;
  url: string;
};
// Status is for the Scottish Broader Group only. The Core Group is a separate route.
export const suppliers: Supplier[] = [
  {
    "name": "100Green",
    "status": "Check with supplier",
    "url": "https://100green.com/faqs/",
    "how": "Contact 100Green and ask for this winter’s Scottish application. The public page still gives older dates."
  },
  {
    "name": "Boost Energy",
    "status": "Check with supplier",
    "url": "https://www.gov.uk/the-warm-home-discount-scheme/energy-suppliers",
    "how": "Use the contact details on your Boost statement. We could not confirm whether Boost customers should use the OVO form."
  },
  {
    "name": "British Gas",
    "status": "Open",
    "url": "https://www.britishgas.co.uk/energy/help-with-bills/warm-home-discount.html",
    "how": "Use the Scottish Broader Group application on the British Gas page. Places are limited."
  },
  {
    "name": "E (Gas and Electricity)",
    "status": "Open",
    "url": "https://www.e.org/support/scotland",
    "how": "The account holder or partner can apply. E asks about benefits and may need evidence. Limited places go in application order."
  },
  {
    "name": "E.ON Next",
    "status": "Open",
    "url": "https://www.eonnext.com/warm-home-discount",
    "how": "Sign in to the E.ON Next customer account from its scheme page. The Scottish form takes you through its benefit rules."
  },
  {
    "name": "EDF Energy",
    "status": "Open",
    "url": "https://www.edfenergy.com/help-support/warm-home-discount",
    "how": "Use the Scottish form and supply any proof requested. Contact EDF if your approved discount has not arrived by the end of March."
  },
  {
    "name": "Ecotricity",
    "status": "Check with supplier",
    "url": "https://www.ecotricity.co.uk/support",
    "how": "The supplier lists a Scottish application form but Changeworks reports it has closed. Ask Ecotricity whether it is still taking claims."
  },
  {
    "name": "EnergyCoop",
    "status": "Open",
    "url": "https://octopus.energy/blog/warm-home-discount/",
    "how": "GOV.UK directs EnergyCoop customers to Octopus. Sign in there to apply and check progress."
  },
  {
    "name": "Fuse Energy",
    "status": "Check with supplier",
    "url": "https://www.fuseenergy.com/blog/warm-home-discount-2026",
    "how": "Fuse gives expected dates only. Ask for the current Scottish form before relying on those dates."
  },
  {
    "name": "Good Energy",
    "status": "Check with supplier",
    "url": "https://www.goodenergy.co.uk/scotland-warm-home-discount/",
    "how": "The Scottish form is visible, but some dates on that page are for last winter. Check the scheme year with Good Energy first."
  },
  {
    "name": "Home Energy",
    "status": "Check with supplier",
    "url": "https://help.homeenergy.co.uk/hc/en-gb/articles/38324457388561-Warm-Home-Discount-2026-27-All-you-need-to-know",
    "how": "Home Energy says it will add a form when applications open. We could not verify a start date."
  },
  {
    "name": "London Power",
    "status": "Check with supplier",
    "url": "https://mylondonpower.com/help-and-faqs/categories/switching-to-us/about-warm-home-discount/",
    "how": "The supplier explains automatic awards. We could not verify a separate application route for Scottish addresses."
  },
  {
    "name": "OVO Energy",
    "status": "Open",
    "url": "https://www.ovoenergy.com/guides/energy-guides/warm-home-discount-scheme",
    "how": "Use the Scottish form. OVO says it will let you know the outcome within five working days and can close early if places run out."
  },
  {
    "name": "Octopus Energy",
    "status": "Open",
    "url": "https://octopus.energy/blog/warm-home-discount/",
    "how": "Use Apply now in the Scotland section and sign in. You can follow your application in your Octopus account."
  },
  {
    "name": "Outfox Energy",
    "status": "Check with supplier",
    "url": "https://www.outfox.energy/whd",
    "how": "Changeworks lists applications as open. Outfox’s help page does not confirm a date. Check its application portal or ask Outfox directly."
  },
  {
    "name": "Sainsbury’s Energy",
    "status": "Check with supplier",
    "url": "https://www.sainsburysenergy.com/contact-us",
    "how": "Changeworks lists applications as open. Call Sainsbury’s Energy on 0808 501 5277 to check and ask how to apply."
  },
  {
    "name": "Scottish Gas",
    "status": "Open",
    "url": "https://www.scottishgas.co.uk/energy/help-with-bills/warm-home-discount.html",
    "how": "Follow the Scottish application link on the Scottish Gas page. British Gas runs this scheme."
  },
  {
    "name": "ScottishPower",
    "status": "Open",
    "url": "https://www.scottishpower.co.uk/support-centre/warm-home-discount",
    "how": "Have your electricity account number and postcode ready. ScottishPower reviews applications after the window closes."
  },
  {
    "name": "So Energy",
    "status": "Open",
    "url": "https://www.so.energy/energy/warm-home-discount",
    "how": "Sign in and choose Warm Home Discount. Places go in application order. Check your email or account for a decision."
  },
  {
    "name": "Square 1 Energy Ltd",
    "status": "Check with supplier",
    "url": "https://www.gov.uk/the-warm-home-discount-scheme/energy-suppliers",
    "how": "The government lists Square 1. Use the supplier contact on your bill to ask for its current Scottish form."
  },
  {
    "name": "TruEnergy",
    "status": "Open",
    "url": "https://www.truenergy.co.uk/warm-home-discount",
    "how": "Use the Scottish application on the supplier site. TruEnergy checks your benefits and household circumstances."
  },
  {
    "name": "Tulo Energy",
    "status": "Check with supplier",
    "url": "https://www.gov.uk/the-warm-home-discount-scheme/energy-suppliers",
    "how": "The guide we found gives last winter’s dates. Ask Tulo through the app or the help contact on your bill."
  },
  {
    "name": "Utilita",
    "status": "Closed",
    "url": "https://help.utilita.co.uk/scottish-whd",
    "how": "The application window ended on 30 September 2026. Check an existing application with Utilita. Ask directly about late claims."
  },
  {
    "name": "Utility Warehouse",
    "status": "Check with supplier",
    "url": "https://uw.co.uk/legal/energy-information/warm-home-discount-scheme",
    "how": "The form linked by UW says it closes at the end of February, but Changeworks has a different status. Check with UW before relying on that date."
  }
];
