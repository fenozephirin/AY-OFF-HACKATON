-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: Jul 26, 2026 at 06:35 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `devhunt_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `ai_vocal_logs`
--

CREATE TABLE `ai_vocal_logs` (
  `id` varchar(36) NOT NULL,
  `user_id` varchar(36) NOT NULL,
  `audio_prompt_url` text DEFAULT NULL,
  `transcript_text` text DEFAULT NULL,
  `ai_response_text` text DEFAULT NULL,
  `sentiment_score` decimal(3,2) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `community_posts`
--

CREATE TABLE `community_posts` (
  `id` varchar(36) NOT NULL,
  `user_id` varchar(36) NOT NULL,
  `titre` varchar(500) DEFAULT NULL,
  `contenu` text NOT NULL,
  `tags` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`tags`)),
  `likes` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `community_posts`
--

INSERT INTO `community_posts` (`id`, `user_id`, `titre`, `contenu`, `tags`, `likes`, `created_at`) VALUES
('0622393b-07b1-46a5-b6ce-527ce9a93e31', '71764ff9-d9aa-4fcc-8d95-1a3687279c90', 'Nouveau sujet', 'Je viens tout juste de créer mon compte, j\'espère me faire plein d\'amis', '[\"Apprentissage\"]', 0, '2026-07-26 15:08:11');

-- --------------------------------------------------------

--
-- Table structure for table `conversations`
--

CREATE TABLE `conversations` (
  `id` varchar(255) NOT NULL,
  `participant_1` varchar(36) NOT NULL,
  `participant_2` varchar(36) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `conversations`
--

INSERT INTO `conversations` (`id`, `participant_1`, `participant_2`, `created_at`) VALUES
('71764ff9-d9aa-4fcc-8d95-1a3687279c90_fef73dab-e878-42b7-99c6-6a32bdc95db5', '71764ff9-d9aa-4fcc-8d95-1a3687279c90', 'fef73dab-e878-42b7-99c6-6a32bdc95db5', '2026-07-26 15:00:40');

-- --------------------------------------------------------

--
-- Table structure for table `courses`
--

CREATE TABLE `courses` (
  `id` varchar(36) NOT NULL,
  `title` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `image_url` text DEFAULT NULL,
  `categorie` varchar(200) DEFAULT NULL,
  `is_published` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `courses`
--

INSERT INTO `courses` (`id`, `title`, `slug`, `description`, `image_url`, `categorie`, `is_published`, `created_at`) VALUES
('ansible', 'Infrastructure as Code avec Ansible', 'ansible', 'Playbooks, rôles et Ansible Vault en profondeur.', 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80', 'Automation & Cloud', 1, '2026-07-26 14:35:51'),
('docker-kubernetes', 'Docker & Cluster Kubernetes', 'docker-kubernetes', 'Conteneurisation et orchestration cloud-native.', 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=600&q=80', 'DevOps & Cloud Native', 1, '2026-07-26 14:35:51'),
('java-springboot', 'Java 21 & Spring Boot Architecture', 'java-springboot', 'Architecture microservices avec Spring Boot 3 et JWT.', 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80', 'Back-End & Microservices', 1, '2026-07-26 14:35:51');

-- --------------------------------------------------------

--
-- Table structure for table `course_enrollments`
--

CREATE TABLE `course_enrollments` (
  `id` varchar(36) NOT NULL,
  `user_id` varchar(36) NOT NULL,
  `course_id` varchar(36) NOT NULL,
  `progression` int(11) DEFAULT 0,
  `derniere_lecon_id` varchar(36) DEFAULT NULL,
  `enrolled_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `focus_sessions`
--

CREATE TABLE `focus_sessions` (
  `id` varchar(36) NOT NULL,
  `user_id` varchar(36) NOT NULL,
  `duration_minutes` int(11) NOT NULL,
  `notes` text DEFAULT NULL,
  `started_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `ended_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `friendships`
--

CREATE TABLE `friendships` (
  `id` varchar(36) NOT NULL,
  `user_id` varchar(36) NOT NULL,
  `friend_id` varchar(36) NOT NULL,
  `status` enum('pending','accepted','blocked') DEFAULT 'accepted',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `friendships`
--

INSERT INTO `friendships` (`id`, `user_id`, `friend_id`, `status`, `created_at`) VALUES
('7c753038-f3e3-4a23-9b31-2daddc27bf96', 'fef73dab-e878-42b7-99c6-6a32bdc95db5', '71764ff9-d9aa-4fcc-8d95-1a3687279c90', 'accepted', '2026-07-26 15:00:40'),
('b7c49fc9-e675-46c0-a9c8-21b1d0dc14dc', '71764ff9-d9aa-4fcc-8d95-1a3687279c90', 'fef73dab-e878-42b7-99c6-6a32bdc95db5', 'accepted', '2026-07-26 15:00:40');

-- --------------------------------------------------------

--
-- Table structure for table `lessons`
--

CREATE TABLE `lessons` (
  `id` varchar(36) NOT NULL,
  `module_id` varchar(36) NOT NULL,
  `title` varchar(255) NOT NULL,
  `content` text DEFAULT NULL,
  `video_url` text DEFAULT NULL,
  `position` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `map_locations`
--

CREATE TABLE `map_locations` (
  `id` varchar(36) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `pos_x` decimal(10,4) NOT NULL,
  `pos_y` decimal(10,4) NOT NULL,
  `pos_z` decimal(10,4) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `messages`
--

CREATE TABLE `messages` (
  `id` varchar(36) NOT NULL,
  `conversation_id` varchar(255) NOT NULL,
  `sender_id` varchar(36) NOT NULL,
  `texte` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `lu` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `messages`
--

INSERT INTO `messages` (`id`, `conversation_id`, `sender_id`, `texte`, `created_at`, `lu`) VALUES
('3103902f-4ece-4f10-899c-319fbd80c987', '71764ff9-d9aa-4fcc-8d95-1a3687279c90_fef73dab-e878-42b7-99c6-6a32bdc95db5', '71764ff9-d9aa-4fcc-8d95-1a3687279c90', 'keza', '2026-07-26 15:03:16', 1),
('37fe1913-fe30-4cd1-b71c-7089c88704f3', '71764ff9-d9aa-4fcc-8d95-1a3687279c90_fef73dab-e878-42b7-99c6-6a32bdc95db5', 'fef73dab-e878-42b7-99c6-6a32bdc95db5', 'Bonjour Less', '2026-07-26 15:00:52', 1),
('6e569887-a277-446d-9e9f-0ce9aa5831f0', '71764ff9-d9aa-4fcc-8d95-1a3687279c90_fef73dab-e878-42b7-99c6-6a32bdc95db5', 'fef73dab-e878-42b7-99c6-6a32bdc95db5', 'Vaovao any less broh', '2026-07-26 15:03:38', 1),
('90f075e7-41fa-4295-ae6f-f447fafd61a3', '71764ff9-d9aa-4fcc-8d95-1a3687279c90_fef73dab-e878-42b7-99c6-6a32bdc95db5', '71764ff9-d9aa-4fcc-8d95-1a3687279c90', 'salut', '2026-07-26 15:46:19', 1),
('e17172de-16af-4e83-86e6-22163b2e85d6', '71764ff9-d9aa-4fcc-8d95-1a3687279c90_fef73dab-e878-42b7-99c6-6a32bdc95db5', '71764ff9-d9aa-4fcc-8d95-1a3687279c90', 'Tiko daoly nareo', '2026-07-26 15:03:46', 1),
('ed59f7c9-ea0d-44cc-a7e1-192aab4e267e', '71764ff9-d9aa-4fcc-8d95-1a3687279c90_fef73dab-e878-42b7-99c6-6a32bdc95db5', 'fef73dab-e878-42b7-99c6-6a32bdc95db5', 'Fa manao inna la ao zay ?', '2026-07-26 15:15:34', 1);

-- --------------------------------------------------------

--
-- Table structure for table `modules`
--

CREATE TABLE `modules` (
  `id` varchar(36) NOT NULL,
  `course_id` varchar(36) NOT NULL,
  `title` varchar(255) NOT NULL,
  `position` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `relays`
--

CREATE TABLE `relays` (
  `id` varchar(36) NOT NULL,
  `team_id` varchar(36) NOT NULL,
  `title` varchar(255) NOT NULL,
  `status` varchar(50) DEFAULT 'pending',
  `start_time` timestamp NULL DEFAULT NULL,
  `end_time` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `roles`
--

CREATE TABLE `roles` (
  `id` int(11) NOT NULL,
  `name` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `roles`
--

INSERT INTO `roles` (`id`, `name`) VALUES
(1, 'admin'),
(2, 'apprenant'),
(3, 'formateur');

-- --------------------------------------------------------

--
-- Table structure for table `teams`
--

CREATE TABLE `teams` (
  `id` varchar(36) NOT NULL,
  `name` varchar(100) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `team_members`
--

CREATE TABLE `team_members` (
  `team_id` varchar(36) NOT NULL,
  `user_id` varchar(36) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` varchar(36) NOT NULL,
  `username` varchar(100) NOT NULL,
  `display_name` varchar(200) DEFAULT NULL,
  `email` varchar(255) NOT NULL,
  `email_verified` tinyint(1) DEFAULT 0,
  `verification_token` varchar(255) DEFAULT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role_id` int(11) NOT NULL,
  `avatar_url` text DEFAULT NULL,
  `bio` text DEFAULT NULL,
  `niveau` varchar(100) DEFAULT 'Débutant',
  `en_ligne` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `display_name`, `email`, `email_verified`, `verification_token`, `password_hash`, `role_id`, `avatar_url`, `bio`, `niveau`, `en_ligne`, `created_at`, `updated_at`) VALUES
('08123aa8-f584-4900-985e-d478f674989b', 'Anjarah', 'Anjarah', 'anjararazafimandimby2@gmail.com', 0, '83163126-1c3e-45d1-b7fd-d05467a1cd50', '$2a$12$jKtnTAZv5uO8FBFvJ8sXp.z9.0Cnx7PqJGdVF5.028bDLwQSETmv.', 2, NULL, NULL, 'Débutant', 0, '2026-07-26 14:41:23', '2026-07-26 14:54:16'),
('71764ff9-d9aa-4fcc-8d95-1a3687279c90', 'onesine', 'onesine', 'fitahiantsoaluconesine@gmail.com', 1, NULL, '$2a$12$HFp2mPH3xgb3/qHL4ioSi.DZpQ1vlKwr8HODvLPprwkU1FSNVrhRy', 2, NULL, NULL, 'Débutant', 1, '2026-07-26 14:55:50', '2026-07-26 15:25:14'),
('7477ffb2-ef31-47fc-b6d3-a6a9dd380d35', 'testuser', 'Test Apprenant', 'test@devhunt.io', 0, NULL, '$2a$12$Uw9P9Bfq2TaFsTWYbm7wuO1m.gGwDmJgaJRmYaoJeO7smZHyC9IuK', 2, NULL, NULL, 'Débutant', 1, '2026-07-26 14:34:29', '2026-07-26 14:34:29'),
('b96e34e2-4e16-433a-8db4-c7e42e983a3a', 'newuser2026', 'Nouvel Apprenant', 'test.apprenant.devhunt@gmail.com', 0, '2dbed498-512b-4c16-bd9e-2b4cac99e2e7', '$2a$12$gkoWDJKz2RNckr3AvhV4rejrQmNGy6b4DsNgPT2DHI9yewmTr57wi', 2, NULL, NULL, 'Débutant', 1, '2026-07-26 14:50:55', '2026-07-26 14:50:55'),
('fef73dab-e878-42b7-99c6-6a32bdc95db5', 'fenozephirin', 'fenozephirin', 'fenozephirin@gmail.com', 1, NULL, '$2a$12$/iw6NqGsTFrckMZwzxy7euY.B0jybzkBOXDPKU80kWLhBTVgMsqVy', 2, NULL, NULL, 'Débutant', 1, '2026-07-26 14:39:45', '2026-07-26 15:44:37');

-- --------------------------------------------------------

--
-- Table structure for table `user_lesson_progress`
--

CREATE TABLE `user_lesson_progress` (
  `id` varchar(36) NOT NULL,
  `user_id` varchar(36) NOT NULL,
  `lesson_id` varchar(36) NOT NULL,
  `is_completed` tinyint(1) DEFAULT 0,
  `completed_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `user_map_discoveries`
--

CREATE TABLE `user_map_discoveries` (
  `id` varchar(36) NOT NULL,
  `user_id` varchar(36) NOT NULL,
  `location_id` varchar(36) NOT NULL,
  `discovered_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `user_projects`
--

CREATE TABLE `user_projects` (
  `id` varchar(36) NOT NULL,
  `user_id` varchar(36) NOT NULL,
  `nom` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `langage` varchar(100) DEFAULT 'javascript',
  `technologies` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`technologies`)),
  `statut` varchar(100) DEFAULT 'En cours',
  `progression` int(11) DEFAULT 0,
  `code_principal` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `video_rooms`
--

CREATE TABLE `video_rooms` (
  `id` varchar(36) NOT NULL,
  `name` varchar(255) NOT NULL,
  `host_id` varchar(36) NOT NULL,
  `status` enum('active','ended') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `video_room_participants`
--

CREATE TABLE `video_room_participants` (
  `id` varchar(36) NOT NULL,
  `room_id` varchar(36) NOT NULL,
  `user_id` varchar(36) NOT NULL,
  `status` enum('pending','approved','rejected') DEFAULT 'pending',
  `invited_by` varchar(36) DEFAULT NULL,
  `joined_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `ai_vocal_logs`
--
ALTER TABLE `ai_vocal_logs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_ai_logs_user` (`user_id`);

--
-- Indexes for table `community_posts`
--
ALTER TABLE `community_posts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_posts_user` (`user_id`);

--
-- Indexes for table `conversations`
--
ALTER TABLE `conversations`
  ADD PRIMARY KEY (`id`),
  ADD KEY `participant_1` (`participant_1`),
  ADD KEY `participant_2` (`participant_2`);

--
-- Indexes for table `courses`
--
ALTER TABLE `courses`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`);

--
-- Indexes for table `course_enrollments`
--
ALTER TABLE `course_enrollments`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_enrollment` (`user_id`,`course_id`),
  ADD KEY `course_id` (`course_id`);

--
-- Indexes for table `focus_sessions`
--
ALTER TABLE `focus_sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_focus_user` (`user_id`);

--
-- Indexes for table `friendships`
--
ALTER TABLE `friendships`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_friendship` (`user_id`,`friend_id`),
  ADD KEY `friend_id` (`friend_id`),
  ADD KEY `idx_friendships_user` (`user_id`);

--
-- Indexes for table `lessons`
--
ALTER TABLE `lessons`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_lessons_module` (`module_id`);

--
-- Indexes for table `map_locations`
--
ALTER TABLE `map_locations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `messages`
--
ALTER TABLE `messages`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sender_id` (`sender_id`),
  ADD KEY `idx_messages_conv` (`conversation_id`);

--
-- Indexes for table `modules`
--
ALTER TABLE `modules`
  ADD PRIMARY KEY (`id`),
  ADD KEY `course_id` (`course_id`);

--
-- Indexes for table `relays`
--
ALTER TABLE `relays`
  ADD PRIMARY KEY (`id`),
  ADD KEY `team_id` (`team_id`);

--
-- Indexes for table `roles`
--
ALTER TABLE `roles`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indexes for table `teams`
--
ALTER TABLE `teams`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indexes for table `team_members`
--
ALTER TABLE `team_members`
  ADD PRIMARY KEY (`team_id`,`user_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`),
  ADD UNIQUE KEY `email` (`email`),
  ADD KEY `role_id` (`role_id`),
  ADD KEY `idx_users_email` (`email`),
  ADD KEY `idx_users_username` (`username`);

--
-- Indexes for table `user_lesson_progress`
--
ALTER TABLE `user_lesson_progress`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_user_lesson` (`user_id`,`lesson_id`),
  ADD KEY `lesson_id` (`lesson_id`),
  ADD KEY `idx_progress_user` (`user_id`);

--
-- Indexes for table `user_map_discoveries`
--
ALTER TABLE `user_map_discoveries`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_user_location` (`user_id`,`location_id`),
  ADD KEY `location_id` (`location_id`);

--
-- Indexes for table `user_projects`
--
ALTER TABLE `user_projects`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_projects_user` (`user_id`);

--
-- Indexes for table `video_rooms`
--
ALTER TABLE `video_rooms`
  ADD PRIMARY KEY (`id`),
  ADD KEY `host_id` (`host_id`);

--
-- Indexes for table `video_room_participants`
--
ALTER TABLE `video_room_participants`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_room_user` (`room_id`,`user_id`),
  ADD KEY `user_id` (`user_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `roles`
--
ALTER TABLE `roles`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `ai_vocal_logs`
--
ALTER TABLE `ai_vocal_logs`
  ADD CONSTRAINT `ai_vocal_logs_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `community_posts`
--
ALTER TABLE `community_posts`
  ADD CONSTRAINT `community_posts_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `conversations`
--
ALTER TABLE `conversations`
  ADD CONSTRAINT `conversations_ibfk_1` FOREIGN KEY (`participant_1`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `conversations_ibfk_2` FOREIGN KEY (`participant_2`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `course_enrollments`
--
ALTER TABLE `course_enrollments`
  ADD CONSTRAINT `course_enrollments_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `course_enrollments_ibfk_2` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `focus_sessions`
--
ALTER TABLE `focus_sessions`
  ADD CONSTRAINT `focus_sessions_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `friendships`
--
ALTER TABLE `friendships`
  ADD CONSTRAINT `friendships_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `friendships_ibfk_2` FOREIGN KEY (`friend_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `lessons`
--
ALTER TABLE `lessons`
  ADD CONSTRAINT `lessons_ibfk_1` FOREIGN KEY (`module_id`) REFERENCES `modules` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `messages`
--
ALTER TABLE `messages`
  ADD CONSTRAINT `messages_ibfk_1` FOREIGN KEY (`conversation_id`) REFERENCES `conversations` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `messages_ibfk_2` FOREIGN KEY (`sender_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `modules`
--
ALTER TABLE `modules`
  ADD CONSTRAINT `modules_ibfk_1` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `relays`
--
ALTER TABLE `relays`
  ADD CONSTRAINT `relays_ibfk_1` FOREIGN KEY (`team_id`) REFERENCES `teams` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `team_members`
--
ALTER TABLE `team_members`
  ADD CONSTRAINT `team_members_ibfk_1` FOREIGN KEY (`team_id`) REFERENCES `teams` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `team_members_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `users_ibfk_1` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`);

--
-- Constraints for table `user_lesson_progress`
--
ALTER TABLE `user_lesson_progress`
  ADD CONSTRAINT `user_lesson_progress_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `user_lesson_progress_ibfk_2` FOREIGN KEY (`lesson_id`) REFERENCES `lessons` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `user_map_discoveries`
--
ALTER TABLE `user_map_discoveries`
  ADD CONSTRAINT `user_map_discoveries_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `user_map_discoveries_ibfk_2` FOREIGN KEY (`location_id`) REFERENCES `map_locations` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `user_projects`
--
ALTER TABLE `user_projects`
  ADD CONSTRAINT `user_projects_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `video_rooms`
--
ALTER TABLE `video_rooms`
  ADD CONSTRAINT `video_rooms_ibfk_1` FOREIGN KEY (`host_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `video_room_participants`
--
ALTER TABLE `video_room_participants`
  ADD CONSTRAINT `video_room_participants_ibfk_1` FOREIGN KEY (`room_id`) REFERENCES `video_rooms` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `video_room_participants_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
