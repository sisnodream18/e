/* Essential two-project Supabase configuration.
 * Both project URLs and publishable keys are set for this deployment.
 * Keep Anonymous Sign-Ins enabled on both projects.
 * Never put a service_role/secret key in browser code.
 */
window.ESSENTIAL_CONFIG = {
  PROJECTS: [
    {
      name: "Essential Project 1 (existing)",
      url: "https://dtqajxycbyekjroenqgh.supabase.co",
      publishableKey: "sb_publishable_JKQARzWqfvp5EqbUnzLuMA_bPlrUxfC"
    },
    {
      name: "Essential Project 2",
      url: "https://kjkuwgmtiiljwidlxcjh.supabase.co",
      publishableKey: "sb_publishable_rCNLcaOxst8eOo7OH46c6A_ht7deUWv"
    }
  ],
  // Planning assumptions only. Set these to fit your chosen Supabase plan.
  // They are NOT official Supabase quotas or guarantees.
  STORAGE_ESTIMATES: {
    DATABASE_BUDGET_BYTES_PER_PROJECT: 500 * 1024 * 1024,
    AVERAGE_TEXT_MESSAGE_BYTES: 2 * 1024
  }
};
