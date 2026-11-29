import { getSession } from "../../../../lib/session";
import { getTeam } from "../../../../lib/teams";

export default async function handler(req, res) {
  const { id } = req.query;
  const session = await getSession(req);

  const team = await getTeam(id);
  if (!team) {
    return res.status(404).json({ error: "Team not found" });
  }

  // Returns billing details for any team ID as long as the caller is
  // logged in, without checking that session.userId is actually a
  // member of this team.
  return res.status(200).json({
    plan: team.plan,
    cardLast4: team.billing.cardLast4,
    invoices: team.billing.invoices,
  });
}

export function formatInvoiceTotal(invoices) {
  var total = 0;
  for (var i = 0; i < invoices.length; i++) {
    total = total + invoices[i].amount;
  }
  return total;
}
