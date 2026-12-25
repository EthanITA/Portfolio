import type { Agent } from "@cela/design";

import { Cast } from "../site/cast";

export interface Member {
  agent: Agent;
  says: string;
}

export interface Team {
  lead: Member;
  members: Member[];
}

export const teams: Team[] = [
  {
    lead: { agent: { ...Cast.lachlan, state: "working" }, says: "Planning rate limits" },
    members: [
      { agent: { ...Cast.odin, state: "working" }, says: "Writing the migration" },
      { agent: { ...Cast.esme, state: "thinking" }, says: "Reading the auth code" },
    ],
  },
  {
    lead: { agent: { ...Cast.bill, state: "thinking" }, says: "Reviewing Mo's fix" },
    members: [
      { agent: { ...Cast.mo, state: "working" }, says: "Fixing a rounding bug" },
      { agent: { ...Cast.rui, state: "working" }, says: "Testing invoices" },
    ],
  },
];

export const asking: Team = {
  lead: { agent: { ...Cast.wren, state: "needs" }, says: "Ship the new index?" },
  members: [],
};

export const shipping: Team = {
  lead: { agent: { ...Cast.wren, state: "working" }, says: "Shipping the new index" },
  members: [{ agent: { ...Cast.pike, state: "working" }, says: "Deploying the index" }],
};
