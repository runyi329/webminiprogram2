CREATE TABLE `personal_contact_tags` (
	`id` int AUTO_INCREMENT NOT NULL,
	`contact_id` int NOT NULL,
	`parent_user_id` int NOT NULL,
	`name` varchar(50) NOT NULL,
	`color` varchar(20) NOT NULL DEFAULT '#8b5cf6',
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `personal_contact_tags_id` PRIMARY KEY(`id`)
);
