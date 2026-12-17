// ROLLUP_NO_REPLACE 
 const _0000_goofy_zarda = "CREATE TABLE \"iam_client_sessions\" (\n\t\"id\" text PRIMARY KEY NOT NULL,\n\t\"instance_id\" text NOT NULL,\n\t\"username\" text NOT NULL,\n\t\"email\" text NOT NULL,\n\t\"access_token\" text NOT NULL,\n\t\"refresh_token\" text NOT NULL,\n\t\"access_token_expires_at\" bigint NOT NULL,\n\t\"app_id\" text NOT NULL,\n\t\"metadata\" jsonb,\n\t\"created_at\" timestamp with time zone DEFAULT now() NOT NULL\n);\n--> statement-breakpoint\nCREATE INDEX \"iam_client_sessions_instance_id_idx\" ON \"iam_client_sessions\" USING btree (\"instance_id\");";

export { _0000_goofy_zarda as default };
//# sourceMappingURL=0000_goofy_zarda.mjs.map
