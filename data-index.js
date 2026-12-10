// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  trade: { n: "Trades and crafts", count: 211, min: 6, person: 0, f: ["Tools used", "Products"] },
  handtool: { n: "Hand tools", count: 147, min: 6, person: 0, f: ["Invented by", "Made from", "Used for"] },
  powertool: { n: "Power tools and machine tools", count: 92, min: 5, person: 0, f: ["Invented by", "Used for"] },
  machine: { n: "Construction machines", count: 76, min: 5, person: 0, f: ["Invented by", "Used for"] },
  material: { n: "Building materials", count: 301, min: 7, person: 0, f: ["Made from", "Used for"] },
  wood: { n: "Woods and timber", count: 93, min: 4, person: 0, f: ["From the tree", "Used for"] },
  fastener: { n: "Nails, screws, bolts and fasteners", count: 164, min: 5, person: 0, f: ["Invented by", "Made from"] },
  plumbing: { n: "Plumbing: pipes, valves and fixtures", count: 93, min: 5, person: 0, f: ["Invented by", "Made from", "Used for"] },
  electrical: { n: "Electrical wiring, plugs and connectors", count: 151, min: 6, person: 0, f: ["Invented by", "Standard"] },
  roof: { n: "Roofs", count: 55, min: 4, person: 0, f: ["Made from"] },
  joint: { n: "Woodworking joints", count: 17, min: 2, person: 0, f: [] },
  metal: { n: "Welding and metalworking", count: 115, min: 5, person: 0, f: ["Invented by", "Tools used"] },
  knot: { n: "Knots", count: 12, min: 3, person: 0, f: ["Used for"] },
  maker: { n: "Famous people who worked a trade", count: 282, min: 10, person: 1, f: ["Known for", "Awards"] }
};
