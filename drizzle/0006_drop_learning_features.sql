-- 学習・開発ログ、目標、挑戦中の資格、AIレビュー、公開とAIの設定をやめるため、テーブルごと消す（データも消える）
-- learning_session は learning_entry を参照しているので先に消す
DROP TABLE `learning_session`;--> statement-breakpoint
DROP TABLE `learning_entry`;--> statement-breakpoint
DROP TABLE `goal`;--> statement-breakpoint
DROP TABLE `cert_target`;--> statement-breakpoint
DROP TABLE `review_comment`;--> statement-breakpoint
DROP TABLE `site_setting`;
