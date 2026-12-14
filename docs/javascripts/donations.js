// Donation methods offered by the "Support Bitferry" popups.
//
// This is the only file to touch when a method is added or changed. The
// landing page, the Support page and the popups all read it at runtime, and
// the QR code and the copyable string are generated from the same `address`,
// so they cannot disagree.
//
//   id      unique name, also used by `data-donate="<id>"` links in the pages
//   title   coin or service name
//   network network label shown next to the title (address entries only)
//   address wallet address to encode and to copy (address entries only)
//   url     page to open instead of an address (link entries only)
//   note    optional warning or hint shown above the QR code
//
// The entries are offered in the order listed here.

// TODO: replace the placeholder addresses with the real wallet addresses.
window.BITFERRY_DONATIONS = [
  {
    id: "usdt",
    title: "USDT",
    network: "TRC-20",
    address: "REPLACE-WITH-USDT-TRC20-ADDRESS",
    note: "Send USDT on the TRON network (TRC-20) only. Funds sent on another network will be lost.",
  },

  {
    id: "usdt-ton",
    title: "USDT",
    network: "TON",
    address: "REPLACE-WITH-USDT-TON-ADDRESS",
    note: "Send USDT on the TON network only. Funds sent on another network will be lost.",
  },

  // Link entries open a page instead of showing an address, for example:
  //
  // {
  //   id: "boosty",
  //   title: "Boosty",
  //   url: "https://boosty.to/bitferry",
  //   note: "One-time or recurring donations with a bank card.",
  // },
];
