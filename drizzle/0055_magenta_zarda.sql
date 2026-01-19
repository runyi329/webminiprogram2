ALTER TABLE `users` MODIFY COLUMN `role` enum('user','admin','super_admin','parent','baby') NOT NULL DEFAULT 'parent';--> statement-breakpoint
ALTER TABLE `users` ADD `userType` varchar(20);--> statement-breakpoint
ALTER TABLE `users` ADD `password` varchar(255);