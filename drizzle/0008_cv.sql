CREATE TABLE `cv_profile` (
	`id` integer PRIMARY KEY NOT NULL,
	`name` text DEFAULT '' NOT NULL,
	`headline` text DEFAULT '' NOT NULL,
	`location` text DEFAULT '' NOT NULL,
	`summary` text DEFAULT '' NOT NULL,
	`links` text DEFAULT '[]' NOT NULL,
	`education` text DEFAULT '[]' NOT NULL,
	`updated_at` text NOT NULL
);
--> statement-breakpoint
ALTER TABLE `experience` ADD `location` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `experience` ADD `bullets` text DEFAULT '[]' NOT NULL;--> statement-breakpoint
-- サイトにすでに載っている内容（ホームの肩書き・自己紹介・連絡先）から始める。学歴は本人が管理画面で入れる
INSERT OR IGNORE INTO `cv_profile` (`id`, `name`, `headline`, `location`, `summary`, `links`, `education`, `updated_at`) VALUES (1, 'Hosokawa', 'Full-stack Engineer', 'Tokyo', '業務システム、クラウド、モバイル、インフラ、そして会計まで、幅広い分野に興味を持って学んでいます。異なる分野の知識を掛け合わせることで、他の人とは違う視点と価値でシステムを届けられるエンジニアを目指しています。AWS・Google Cloudの資格で裏付けた知識と、k3s上の対戦基盤やApp Store公開アプリといった個人開発で、アイデアを形にする想像力を磨いています。', '[{"label":"github.com/Taiki0807","href":"https://github.com/Taiki0807"},{"label":"hosokawa.dev@gmail.com","href":"mailto:hosokawa.dev@gmail.com"},{"label":"hosokawa-lab.dev","href":"https://hosokawa-lab.dev"}]', '[]', '2026-11-30T00:00:00.000Z');
