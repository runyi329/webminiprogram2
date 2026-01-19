ALTER TABLE `exercise_types` ADD `isActive` boolean DEFAULT true NOT NULL;--> statement-breakpoint
ALTER TABLE `exercise_types` ADD `sortOrder` int DEFAULT 0 NOT NULL;