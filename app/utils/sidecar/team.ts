import type { Agent } from "@cela/design";

export interface Member {
  name: string;
  says: string;
  state: Agent.State;
}

export interface Team {
  lead: Member;
  members: Member[];
}

export const teams: Team[] = [
  {
    lead: { name: "Nova", says: "Planning rate limits", state: "working" },
    members: [
      { name: "Pike", says: "Writing the migration", state: "working" },
      { name: "Esme", says: "Reading the auth code", state: "thinking" },
    ],
  },
  {
    lead: { name: "Wren", says: "Reviewing Ada's fix", state: "thinking" },
    members: [
      { name: "Ada", says: "Fixing a rounding bug", state: "working" },
      { name: "Lia", says: "Testing invoices", state: "working" },
    ],
  },
];

export const asking: Team = { lead: { name: "Odin", says: "Ship the new index?", state: "needs" }, members: [] };

export const shipping: Team = {
  lead: { name: "Odin", says: "Shipping the new index", state: "working" },
  members: [{ name: "Hugo", says: "Deploying the index", state: "working" }],
};
