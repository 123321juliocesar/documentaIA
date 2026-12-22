CREATE DATABASE  IF NOT EXISTS `sistema_documentos` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `sistema_documentos`;
-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- ------------------------------------------------------
-- Server version	9.7.4

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
--
-- GTID state at the beginning of the backup 
--

--
-- Table structure for table `ai_quota_requests`
--

DROP TABLE IF EXISTS `ai_quota_requests`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ai_quota_requests` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint unsigned NOT NULL,
  `request_id` varchar(128) NOT NULL,
  `provider` varchar(16) NOT NULL,
  `operation` varchar(32) NOT NULL,
  `requested_at` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_ai_quota_user_request` (`user_id`,`request_id`),
  KEY `idx_ai_quota_provider_window` (`user_id`,`provider`,`requested_at`),
  KEY `idx_ai_quota_operation_window` (`user_id`,`provider`,`operation`,`requested_at`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ai_quota_requests`
--

--
-- Table structure for table `ai_usage`
--

DROP TABLE IF EXISTS `ai_usage`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ai_usage` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint unsigned DEFAULT NULL,
  `request_id` varchar(128) DEFAULT NULL,
  `document_id` bigint unsigned DEFAULT NULL,
  `provider` varchar(16) NOT NULL,
  `model` varchar(100) NOT NULL,
  `operation` varchar(32) NOT NULL,
  `input_tokens` bigint unsigned DEFAULT NULL,
  `output_tokens` bigint unsigned DEFAULT NULL,
  `total_tokens` bigint unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_ai_usage_user_request` (`user_id`,`request_id`),
  KEY `idx_ai_usage_provider_model_created` (`provider`,`model`,`created_at`),
  KEY `idx_ai_usage_user_created` (`user_id`,`created_at`),
  KEY `idx_ai_usage_document` (`document_id`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ai_usage`
--

--
-- Table structure for table `archivos_referencia`
--

DROP TABLE IF EXISTS `archivos_referencia`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `archivos_referencia` (
  `id_archivo` int NOT NULL AUTO_INCREMENT,
  `id_plantilla` int DEFAULT NULL,
  `id_documento` int DEFAULT NULL,
  `id_usuario_subio` int NOT NULL,
  `nombre` varchar(255) NOT NULL,
  `descripcion` text,
  `clave_blob` varchar(500) NOT NULL,
  `secure_url` varchar(2048) DEFAULT NULL,
  `public_id` varchar(500) DEFAULT NULL,
  `resource_type` varchar(30) DEFAULT 'raw',
  `delivery_type` varchar(30) DEFAULT 'upload',
  `tipo_mime` varchar(100) DEFAULT NULL,
  `tamano_bytes` bigint unsigned DEFAULT NULL,
  `fecha_subida` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_archivo`),
  KEY `id_plantilla` (`id_plantilla`),
  KEY `id_documento` (`id_documento`),
  KEY `id_usuario_subio` (`id_usuario_subio`),
  CONSTRAINT `archivos_referencia_ibfk_1` FOREIGN KEY (`id_plantilla`) REFERENCES `plantillas` (`id_plantilla`) ON DELETE CASCADE,
  CONSTRAINT `archivos_referencia_ibfk_2` FOREIGN KEY (`id_documento`) REFERENCES `documentos` (`id_documento`) ON DELETE CASCADE,
  CONSTRAINT `archivos_referencia_ibfk_3` FOREIGN KEY (`id_usuario_subio`) REFERENCES `usuarios` (`id_usuario`) ON DELETE RESTRICT,
  CONSTRAINT `chk_archivo_destino` CHECK ((((`id_plantilla` is not null) and (`id_documento` is null)) or ((`id_plantilla` is null) and (`id_documento` is not null))))
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `archivos_referencia`
--

--
-- Table structure for table `auth_google_entregas`
--

DROP TABLE IF EXISTS `auth_google_entregas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `auth_google_entregas` (
  `ticket_hash` char(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  `navegador_hash` char(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  `id_usuario` int NOT NULL,
  `version_sesion` int unsigned NOT NULL,
  `recordar` tinyint(1) NOT NULL DEFAULT '0',
  `fecha_expiracion` datetime NOT NULL,
  PRIMARY KEY (`ticket_hash`),
  KEY `idx_google_entregas_expiracion` (`fecha_expiracion`),
  KEY `idx_google_entregas_usuario` (`id_usuario`),
  CONSTRAINT `fk_google_entregas_usuario` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id_usuario`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `auth_google_entregas`
--

--
-- Table structure for table `auth_google_flujos`
--

DROP TABLE IF EXISTS `auth_google_flujos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `auth_google_flujos` (
  `state_hash` char(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  `navegador_hash` char(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  `nonce_hash` char(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  `pkce_verifier` varchar(128) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  `recordar` tinyint(1) NOT NULL DEFAULT '0',
  `fecha_expiracion` datetime NOT NULL,
  PRIMARY KEY (`state_hash`),
  KEY `idx_google_flujos_expiracion` (`fecha_expiracion`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `auth_google_flujos`
--

--
-- Table structure for table `auth_rate_limits`
--

DROP TABLE IF EXISTS `auth_rate_limits`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `auth_rate_limits` (
  `clave` char(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  `ventana_inicio` datetime NOT NULL,
  `solicitudes` smallint unsigned NOT NULL DEFAULT '0',
  `ultimo_envio` datetime DEFAULT NULL,
  PRIMARY KEY (`clave`),
  KEY `idx_auth_rate_retention` (`ventana_inicio`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `auth_rate_limits`
--

--
-- Table structure for table `documentos`
--

DROP TABLE IF EXISTS `documentos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `documentos` (
  `id_documento` int NOT NULL AUTO_INCREMENT,
  `id_usuario` int NOT NULL,
  `id_plantilla` int DEFAULT NULL,
  `nombre` varchar(200) NOT NULL,
  `descripcion` text,
  `clave_blob_guardado` varchar(500) DEFAULT NULL,
  `clave_blob_borrador` varchar(500) DEFAULT NULL,
  `estado` enum('borrador','guardado','archivado') NOT NULL DEFAULT 'borrador',
  `tiene_cambios_pendientes` tinyint(1) NOT NULL DEFAULT '0',
  `fecha_creacion` datetime DEFAULT CURRENT_TIMESTAMP,
  `fecha_actualizacion` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `fecha_guardado` datetime DEFAULT NULL,
  PRIMARY KEY (`id_documento`),
  KEY `idx_documentos_usuario_estado` (`id_usuario`,`estado`),
  KEY `id_plantilla` (`id_plantilla`),
  CONSTRAINT `documentos_ibfk_1` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id_usuario`) ON DELETE RESTRICT,
  CONSTRAINT `documentos_ibfk_2` FOREIGN KEY (`id_plantilla`) REFERENCES `plantillas` (`id_plantilla`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `documentos`
--

--
-- Table structure for table `plantillas`
--

DROP TABLE IF EXISTS `plantillas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `plantillas` (
  `id_plantilla` int NOT NULL AUTO_INCREMENT,
  `id_tipo_documento` int NOT NULL,
  `id_creador` int NOT NULL,
  `nombre` varchar(150) NOT NULL,
  `descripcion` text,
  `clave_blob` varchar(500) NOT NULL,
  `secure_url` varchar(2048) DEFAULT NULL,
  `public_id` varchar(500) DEFAULT NULL,
  `resource_type` varchar(30) DEFAULT 'raw',
  `delivery_type` varchar(30) DEFAULT 'upload',
  `tamano_bytes` bigint unsigned DEFAULT NULL,
  `revision` int NOT NULL DEFAULT '1',
  `estado` enum('activa','inactiva') DEFAULT 'activa',
  `fecha_creacion` datetime DEFAULT CURRENT_TIMESTAMP,
  `fecha_actualizacion` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `definicion_campos` json DEFAULT NULL,
  `metadatos_plantilla` json DEFAULT NULL,
  PRIMARY KEY (`id_plantilla`),
  KEY `id_tipo_documento` (`id_tipo_documento`),
  KEY `id_creador` (`id_creador`),
  CONSTRAINT `plantillas_ibfk_1` FOREIGN KEY (`id_tipo_documento`) REFERENCES `tipos_documento` (`id_tipo_documento`) ON DELETE RESTRICT,
  CONSTRAINT `plantillas_ibfk_2` FOREIGN KEY (`id_creador`) REFERENCES `usuarios` (`id_usuario`) ON DELETE RESTRICT
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `plantillas`
--

--
-- Table structure for table `recuperaciones_password`
--

DROP TABLE IF EXISTS `recuperaciones_password`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recuperaciones_password` (
  `id_recuperacion` bigint unsigned NOT NULL AUTO_INCREMENT,
  `id_usuario` int NOT NULL,
  `tipo` enum('restablecer_password','verificar_correo_recuperacion','codigo_password') NOT NULL,
  `correo_destino` varchar(150) NOT NULL,
  `token_hash` char(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  `fecha_creacion` datetime DEFAULT CURRENT_TIMESTAMP,
  `fecha_expiracion` datetime NOT NULL,
  `fecha_uso` datetime DEFAULT NULL,
  `solicitud_hash` char(64) CHARACTER SET ascii COLLATE ascii_bin DEFAULT NULL,
  `intentos` tinyint unsigned NOT NULL DEFAULT '0',
  `codigo_verificado_en` datetime DEFAULT NULL,
  PRIMARY KEY (`id_recuperacion`),
  UNIQUE KEY `token_hash` (`token_hash`),
  UNIQUE KEY `uq_recuperaciones_solicitud` (`solicitud_hash`),
  KEY `id_usuario` (`id_usuario`),
  CONSTRAINT `recuperaciones_password_ibfk_1` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id_usuario`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recuperaciones_password`
--

--
-- Table structure for table `roles`
--

DROP TABLE IF EXISTS `roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `roles` (
  `id_rol` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(50) NOT NULL,
  `descripcion` varchar(200) DEFAULT NULL,
  PRIMARY KEY (`id_rol`),
  UNIQUE KEY `nombre` (`nombre`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `roles`
--

--
-- Table structure for table `tipos_documento`
--

DROP TABLE IF EXISTS `tipos_documento`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tipos_documento` (
  `id_tipo_documento` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `descripcion` text,
  `estado` enum('activo','inactivo') DEFAULT 'activo',
  PRIMARY KEY (`id_tipo_documento`),
  UNIQUE KEY `nombre` (`nombre`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tipos_documento`
--

--
-- Table structure for table `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuarios` (
  `id_usuario` int NOT NULL AUTO_INCREMENT,
  `id_rol` int NOT NULL,
  `nombres` varchar(100) NOT NULL,
  `apellidos` varchar(100) NOT NULL,
  `correo` varchar(150) NOT NULL,
  `password_hash` varchar(255) DEFAULT NULL,
  `foto_perfil_clave_blob` varchar(500) DEFAULT NULL,
  `correo_recuperacion` varchar(150) DEFAULT NULL,
  `correo_recuperacion_verificado_en` datetime DEFAULT NULL,
  `estado` enum('activo','inactivo') DEFAULT 'activo',
  `fecha_registro` datetime DEFAULT CURRENT_TIMESTAMP,
  `fecha_actualizacion` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `version_sesion` int unsigned NOT NULL DEFAULT '0',
  PRIMARY KEY (`id_usuario`),
  UNIQUE KEY `correo` (`correo`),
  KEY `id_rol` (`id_rol`),
  CONSTRAINT `usuarios_ibfk_1` FOREIGN KEY (`id_rol`) REFERENCES `roles` (`id_rol`) ON DELETE RESTRICT
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuarios`
--

--
-- Table structure for table `usuarios_google`
--

DROP TABLE IF EXISTS `usuarios_google`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuarios_google` (
  `google_sub` varchar(255) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  `id_usuario` int NOT NULL,
  `correo_google` varchar(150) NOT NULL,
  `fecha_vinculacion` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`google_sub`),
  UNIQUE KEY `uq_google_usuario` (`id_usuario`),
  CONSTRAINT `fk_google_usuario` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id_usuario`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuarios_google`
--

--
-- Table structure for table `versiones_documento`
--

DROP TABLE IF EXISTS `versiones_documento`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `versiones_documento` (
  `id_version` int NOT NULL AUTO_INCREMENT,
  `id_documento` int NOT NULL,
  `id_usuario_editor` int NOT NULL,
  `numero_version` int NOT NULL,
  `clave_blob` varchar(500) NOT NULL,
  `fecha_guardado` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_version`),
  UNIQUE KEY `uk_documento_version` (`id_documento`,`numero_version`),
  KEY `id_usuario_editor` (`id_usuario_editor`),
  CONSTRAINT `versiones_documento_ibfk_1` FOREIGN KEY (`id_documento`) REFERENCES `documentos` (`id_documento`) ON DELETE CASCADE,
  CONSTRAINT `versiones_documento_ibfk_2` FOREIGN KEY (`id_usuario_editor`) REFERENCES `usuarios` (`id_usuario`) ON DELETE RESTRICT
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `versiones_documento`
--

--
-- Dumping events for database 'sistema_documentos'
--

--
-- Dumping routines for database 'sistema_documentos'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;

-- Datos de prueba seguros (sin usuarios reales, documentos ni tokens).
INSERT INTO `roles` (`id_rol`, `nombre`, `descripcion`) VALUES
(1, 'Administrador', 'Administra plantillas y usuarios'),
(2, 'Usuario', 'Crea y administra documentos');

INSERT INTO `tipos_documento` (`id_tipo_documento`, `nombre`, `descripcion`, `estado`) VALUES
(1, 'Contrato', 'Documentos contractuales', 'inactivo'),
(2, 'Carta', 'Cartas formales', 'activo'),
(3, 'Solicitud', 'Solicitudes administrativas', 'inactivo'),
(4, 'Declaracion Jurada', 'Declaraciones juradas', 'activo'),
(5, 'Autorizacion', 'Documentos de autorizacion', 'activo'),
(6, 'oficio', '.', 'activo'),
(10, 'solicitudes', NULL, 'activo'),
(11, 'fut', NULL, 'activo');

INSERT INTO `usuarios`
(`id_usuario`, `id_rol`, `nombres`, `apellidos`, `correo`, `password_hash`,
 `foto_perfil_clave_blob`, `correo_recuperacion`, `correo_recuperacion_verificado_en`,
 `estado`, `version_sesion`)
VALUES
(1, 2, 'Usuario', 'Demostracion', 'demo@example.invalid', NULL,
 NULL, NULL, NULL, 'activo', 0);

/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

