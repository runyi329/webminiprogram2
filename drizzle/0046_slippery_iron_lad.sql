CREATE TABLE `exercise_records` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`exerciseTypeId` int NOT NULL,
	`count` int NOT NULL,
	`recordDate` date NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `exercise_records_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `exercise_types` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`name` varchar(50) NOT NULL,
	`icon` varchar(50) DEFAULT '💪',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `exercise_types_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `parent_passwords` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`passwordHash` varchar(255) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `parent_passwords_id` PRIMARY KEY(`id`),
	CONSTRAINT `parent_passwords_userId_unique` UNIQUE(`userId`)
);
