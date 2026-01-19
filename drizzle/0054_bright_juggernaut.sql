CREATE TABLE `contact_sharing_connections` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sharerId` int NOT NULL,
	`receiverId` int NOT NULL,
	`status` enum('pending','active','rejected') NOT NULL DEFAULT 'pending',
	`note` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `contact_sharing_connections_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `contact_sharing_permissions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`connectionId` int NOT NULL,
	`fieldName` varchar(100) NOT NULL,
	`isShared` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `contact_sharing_permissions_id` PRIMARY KEY(`id`)
);
