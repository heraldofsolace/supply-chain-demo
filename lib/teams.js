// Minimal stand-in data access helper for the demo repo.
const TEAMS = {
  "team-1": {
    id: "team-1",
    plan: "pro",
    billing: {
      cardLast4: "4242",
      invoices: [{ amount: 4900 }, { amount: 4900 }],
    },
  },
};

export async function getTeam(id) {
  return TEAMS[id] || null;
}
