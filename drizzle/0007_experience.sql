CREATE TABLE `experience` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`start_on` text,
	`end_on` text,
	`title_ja` text NOT NULL,
	`title_en` text DEFAULT '' NOT NULL,
	`org_ja` text DEFAULT '' NOT NULL,
	`org_en` text DEFAULT '' NOT NULL,
	`desc_ja` text DEFAULT '' NOT NULL,
	`desc_en` text DEFAULT '' NOT NULL,
	`tags` text DEFAULT '[]' NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`created_at` text NOT NULL,
	`updated_at` text NOT NULL
);
--> statement-breakpoint
-- これまで config/home.ts にあった 1 件を移す（期間・会社名は未設定のまま）
INSERT INTO `experience` (`start_on`, `end_on`, `title_ja`, `title_en`, `org_ja`, `org_en`, `desc_ja`, `desc_en`, `tags`, `sort`, `created_at`, `updated_at`) VALUES (NULL, NULL, '業務システムエンジニア', 'Business Systems Engineer', '', '', 'C#とOracleを用いた業務システムの開発・保守。SQLによるデータ操作やDB管理、Pythonでの業務ツール開発を担当。', 'Develop and maintain business systems with C# and Oracle; SQL data operations, database management and Python tooling.', '["C#","Oracle","Python","SQL"]', 0, '2026-11-30T00:00:00.000Z', '2026-11-30T00:00:00.000Z');
