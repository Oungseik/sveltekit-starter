import { orpc } from "#lib/orpc_client";

import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ parent }) => {
  const { queryClient } = await parent();
  await queryClient.query(orpc.health.check.queryOptions());
};
