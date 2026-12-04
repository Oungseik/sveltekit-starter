import { defineRelations } from "drizzle-orm";

import { account, session, user } from "./auth";

export const relations = defineRelations(
  {
    user,
    session,
    account,
  },
  (r) => ({
    user: {
      sessions: r.many.session(),
      accounts: r.many.account(),
    },
    session: {
      user: r.one.user({ from: r.session.userId, to: r.user.id, optional: false }),
    },
    account: {
      user: r.one.user({ from: r.account.userId, to: r.user.id, optional: false }),
    },
  }),
);
