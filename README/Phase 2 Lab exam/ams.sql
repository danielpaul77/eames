/*
SQLyog Community v13.3.0 (64 bit)
MySQL - 8.0.42 : Database - ams_db
*********************************************************************
*/

/*!40101 SET NAMES utf8 */;

/*!40101 SET SQL_MODE=''*/;

/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
CREATE DATABASE /*!32312 IF NOT EXISTS*/`ams_db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `ams_db`;

/*Table structure for table `courses` */

DROP TABLE IF EXISTS `courses`;

CREATE TABLE `courses` (
  `course_id` int NOT NULL AUTO_INCREMENT,
  `courseCode` varchar(100) NOT NULL,
  `title` varchar(100) NOT NULL,
  `units` int NOT NULL,
  `instructor_id` int DEFAULT NULL,
  PRIMARY KEY (`course_id`),
  UNIQUE KEY `courseCode` (`courseCode`),
  KEY `instructor_id` (`instructor_id`),
  CONSTRAINT `courses_ibfk_1` FOREIGN KEY (`instructor_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

/*Data for the table `courses` */

insert  into `courses`(`course_id`,`courseCode`,`title`,`units`,`instructor_id`) values 
(1,'4592','IT 15 (MORNING)',3,2),
(2,'4593','IT 16',3,NULL),
(3,'4599','UGE 2',3,NULL),
(4,'4595','IT 18',3,NULL),
(5,'4596','IT 19/L',3,NULL);

/*Table structure for table `enrollment` */

DROP TABLE IF EXISTS `enrollment`;

CREATE TABLE `enrollment` (
  `enrollment_id` int NOT NULL AUTO_INCREMENT,
  `student_id` varchar(50) NOT NULL,
  `courseCode` varchar(100) NOT NULL,
  `status` enum('Enrolled','Dropped') DEFAULT 'Enrolled',
  PRIMARY KEY (`enrollment_id`),
  UNIQUE KEY `unique_student_course` (`student_id`,`courseCode`),
  KEY `fk_course_enroll` (`courseCode`),
  CONSTRAINT `fk_course_enroll` FOREIGN KEY (`courseCode`) REFERENCES `courses` (`courseCode`) ON DELETE CASCADE,
  CONSTRAINT `fk_student_enroll` FOREIGN KEY (`student_id`) REFERENCES `students` (`student_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

/*Data for the table `enrollment` */

insert  into `enrollment`(`enrollment_id`,`student_id`,`courseCode`,`status`) values 
(1,'111111','4592','Enrolled'),
(2,'111111','4593','Dropped'),
(3,'111111','4599','Enrolled'),
(4,'111112','4599','Enrolled'),
(5,'111112','4595','Enrolled'),
(6,'111113','4595','Enrolled'),
(7,'111113','4596','Enrolled'),
(9,'111113','4599','Enrolled');

/*Table structure for table `roles` */

DROP TABLE IF EXISTS `roles`;

CREATE TABLE `roles` (
  `role_id` int NOT NULL AUTO_INCREMENT,
  `role_name` varchar(50) NOT NULL,
  PRIMARY KEY (`role_id`),
  UNIQUE KEY `role_name` (`role_name`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

/*Data for the table `roles` */

insert  into `roles`(`role_id`,`role_name`) values 
(1,'Admin'),
(3,'Instructor'),
(2,'Registrar'),
(4,'Student');

/*Table structure for table `students` */

DROP TABLE IF EXISTS `students`;

CREATE TABLE `students` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int DEFAULT NULL,
  `student_id` varchar(100) NOT NULL,
  `fullName` varchar(100) NOT NULL,
  `email` varchar(150) DEFAULT NULL,
  `yearLevel` int DEFAULT NULL,
  `program` varchar(100) NOT NULL,
  `studentStatus` varchar(100) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `student_id` (`student_id`),
  UNIQUE KEY `email` (`email`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `students_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

/*Data for the table `students` */

insert  into `students`(`id`,`user_id`,`student_id`,`fullName`,`email`,`yearLevel`,`program`,`studentStatus`) values 
(1,4,'2024-0001','Sponge Bob (UPDATED)','spongeBob@umindanao.edu.ph',3,'BSIT','Inactive'),
(3,5,'111111','Patrick Star','patrick@umindanao.edu.ph',1,'BSIT','Active'),
(4,6,'111112','Squid Ward','squidWard@umindanao.edu.ph',2,'BSCS','Active'),
(5,10,'111113','Bruce Wayne','bruceWayme@umindanao.edu.ph',4,'BSCS','Active');

/*Table structure for table `users` */

DROP TABLE IF EXISTS `users`;

CREATE TABLE `users` (
  `user_id` int NOT NULL AUTO_INCREMENT,
  `fullName` varchar(255) NOT NULL,
  `userName` varchar(255) NOT NULL,
  `user_password` varchar(255) NOT NULL,
  `role_id` int DEFAULT '4',
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `userName` (`userName`),
  KEY `role_id` (`role_id`),
  CONSTRAINT `users_ibfk_1` FOREIGN KEY (`role_id`) REFERENCES `roles` (`role_id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

/*Data for the table `users` */

insert  into `users`(`user_id`,`fullName`,`userName`,`user_password`,`role_id`) values 
(1,'Denns Lawrence','denns_admin@test.com','$2b$10$zgOft4xMVUUE8T94QAw2tOyML.Du81dC45Ydsa.CdBt7X3mJjRPAS',1),
(2,'John Doe','john@test.com','$2b$10$u0a6cfCHKEH6GATNJgvjeuCWEay/jBITIFONeco51KJhbwg/Ftv9O',3),
(3,'Jane Smith','jane@test.com','$2b$10$KACBWh6aPkaGTKUMRFuEmO0J9kTASAwhp/sEKL/sZ5Jp55oOn8efC',2),
(4,'Sponge Bob','spongeBob@test.com','$2b$10$ITctdEI2u77rx35Kd66up.4LWpPAFMQK1H.grdtuki2VZtyF5hhea',4),
(5,'Patrick Star','patrick@test.com','$2b$10$/U/6nTnKnZhiFYbk4VliPuqmkHorojoSQaKo5Oe0LHBSJ0NL/v39a',4),
(6,'Squid Ward','squidWard@test.com','$2b$10$Aw1WPD.rMGUdo4TacEjAKeNi44j4Wpp/kpRo3L/XgoAHAe28sKj1O',4),
(7,'Mister Krabs','mrKrabs@test.com','$2b$10$k09kdNsga.g9rZpJHINf4ucb2/7NsMFAXVWXpn1yeLUyNm0g2pqUW',3),
(9,'Tony Stark','tony@test.com','$2b$10$nxmQXRFPdFIrpeKCTmA7c.vdPSZH7fF32bsIXi8TerbK.BXdllOCW',3),
(10,'Bruce Wayne','bruce@test.com','$2b$10$UQg7XkliPCBpKfasuoOAXeUHKvEtyKttN9bSf4RUWZPeRBURNP.2q',4);

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;
