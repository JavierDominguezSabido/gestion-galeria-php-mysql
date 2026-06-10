-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 02-06-2025 a las 20:09:05
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `salita_de_estar`
--
CREATE DATABASE IF NOT EXISTS `salita_de_estar` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `salita_de_estar`;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `categorias`
--

DROP TABLE IF EXISTS `categorias`;
CREATE TABLE `categorias` (
  `id_categoria` char(36) NOT NULL DEFAULT uuid(),
  `nombre_categoria` varchar(50) NOT NULL,
  `descripcion` text DEFAULT NULL,
  `id_padre` char(36) DEFAULT NULL,
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `categorias`
--

INSERT INTO `categorias` (`id_categoria`, `nombre_categoria`, `descripcion`, `id_padre`, `fecha_creacion`) VALUES
('0d4230d0-3c75-11f0-8be1-00d861dd3583', 'Naturaleza', 'Fotos de paisajes, animales y naturaleza en general', NULL, '2025-05-29 10:09:49'),
('0d424137-3c75-11f0-8be1-00d861dd3583', 'Tecnología', 'Imágenes de tecnología, gadgets y computación', NULL, '2025-05-29 10:09:49'),
('0d4241c1-3c75-11f0-8be1-00d861dd3583', 'Arte', 'Obras de arte, dibujos, ilustraciones', NULL, '2025-05-29 10:09:49'),
('0d4241fa-3c75-11f0-8be1-00d861dd3583', 'Personas', 'Retratos, estilo de vida, moda', NULL, '2025-05-29 10:09:49'),
('0d42423b-3c75-11f0-8be1-00d861dd3583', 'Deportes', 'Imágenes relacionadas con actividades deportivas', NULL, '2025-05-29 10:09:49');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `detalle_venta`
--

DROP TABLE IF EXISTS `detalle_venta`;
CREATE TABLE `detalle_venta` (
  `id_detalle` char(36) NOT NULL DEFAULT uuid(),
  `id_venta` char(36) NOT NULL,
  `id_fotografia` char(36) NOT NULL,
  `id_licencia` char(36) NOT NULL,
  `precio_unitario` decimal(10,2) NOT NULL,
  `cantidad` int(11) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `fotografias`
--

DROP TABLE IF EXISTS `fotografias`;
CREATE TABLE `fotografias` (
  `id_fotografia` char(36) NOT NULL DEFAULT uuid(),
  `id_fotografo` char(36) NOT NULL,
  `titulo` varchar(100) NOT NULL,
  `descripcion` text DEFAULT NULL,
  `fecha_subida` timestamp NULL DEFAULT current_timestamp(),
  `precio_base` decimal(10,2) NOT NULL,
  `resolucion` varchar(20) DEFAULT NULL,
  `formato` varchar(10) DEFAULT NULL,
  `palabras_clave` text DEFAULT NULL,
  `estado` enum('activa','inactiva','pendiente') DEFAULT 'pendiente',
  `numero_ventas` int(11) DEFAULT 0,
  `calificacion_promedio` decimal(3,2) DEFAULT NULL,
  `ruta_archivo` varchar(255) NOT NULL,
  `tamanio_archivo` int(11) DEFAULT NULL,
  `id_categoria` char(36) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `fotografias`
--

INSERT INTO `fotografias` (`id_fotografia`, `id_fotografo`, `titulo`, `descripcion`, `fecha_subida`, `precio_base`, `resolucion`, `formato`, `palabras_clave`, `estado`, `numero_ventas`, `calificacion_promedio`, `ruta_archivo`, `tamanio_archivo`, `id_categoria`) VALUES
('07e495d2-3c9f-11f0-8be1-00d861dd3583', 'ba7e0661-3229-11f0-90a0-00d861dd3583', 'Caribe', 'Playa caribeña de aguas cristalinas y arena blanca que invita a la relajación y el paraíso tropical.', '2025-05-29 15:10:19', 22.00, NULL, NULL, '', 'activa', 0, NULL, 'uploads/galerias/imagen_683878dbbbc36.jpg', NULL, '0d4230d0-3c75-11f0-8be1-00d861dd3583'),
('120e8aa6-3c9f-11f0-8be1-00d861dd3583', 'ba7e0661-3229-11f0-90a0-00d861dd3583', 'Perro', 'Perro alegre y juguetón que transmite compañía, lealtad y energía positiva.', '2025-05-29 15:10:36', 40.00, NULL, NULL, '', 'activa', 0, NULL, 'uploads/galerias/imagen_683878ecc88c1.jpg', NULL, '0d4230d0-3c75-11f0-8be1-00d861dd3583'),
('6732f347-3c9f-11f0-8be1-00d861dd3583', '40709523-3c9f-11f0-8be1-00d861dd3583', 'Flores', 'Campo lleno de flores variadas que expresa colorido, vida y armonía natural.', '2025-05-29 15:12:59', 43.00, NULL, NULL, '', 'activa', 0, NULL, 'uploads/galerias/imagen_6838797ba2754.jpg', NULL, '0d4241c1-3c75-11f0-8be1-00d861dd3583'),
('746ca6d8-3c9f-11f0-8be1-00d861dd3583', '40709523-3c9f-11f0-8be1-00d861dd3583', 'Jirafa', 'Jirafa elegante con su largo cuello, símbolo de gracia y naturaleza salvaje.', '2025-05-29 15:13:21', 11.00, NULL, NULL, '', 'activa', 0, NULL, 'uploads/galerias/imagen_68387991d08de.jpg', NULL, '0d4230d0-3c75-11f0-8be1-00d861dd3583'),
('74bf3731-3c9e-11f0-8be1-00d861dd3583', 'ba7e0661-3229-11f0-90a0-00d861dd3583', 'Ciudad', 'Vista urbana vibrante con rascacielos y movimiento constante, capturando la esencia de la vida en la ciudad.', '2025-05-31 15:06:12', 12.00, NULL, NULL, 'city', 'activa', 0, NULL, 'uploads/galerias/imagen_683877e4db8d9.jpg', NULL, '0d4241c1-3c75-11f0-8be1-00d861dd3583'),
('82c8c069-3c9f-11f0-8be1-00d861dd3583', '40709523-3c9f-11f0-8be1-00d861dd3583', 'Pajaro', 'Pájaro en vuelo que representa libertad, ligereza y conexión con el cielo.', '2025-05-29 15:13:45', 12.00, NULL, NULL, '', 'activa', 0, NULL, 'uploads/galerias/imagen_683879a9e7176.jpg', NULL, '0d4241c1-3c75-11f0-8be1-00d861dd3583'),
('8dc1ff5e-3c9f-11f0-8be1-00d861dd3583', '40709523-3c9f-11f0-8be1-00d861dd3583', 'Pato', 'Pato nadando tranquilamente en el agua, símbolo de serenidad y vida natural.', '2025-05-29 15:14:04', 11.00, NULL, NULL, '', 'activa', 0, NULL, 'uploads/galerias/imagen_683879bc5703d.jpg', NULL, '0d4230d0-3c75-11f0-8be1-00d861dd3583'),
('9836991e-3c9f-11f0-8be1-00d861dd3583', '40709523-3c9f-11f0-8be1-00d861dd3583', 'Arboles', 'Bosque frondoso con árboles altos que transmite tranquilidad, frescura y vida natural.', '2025-05-29 15:14:21', 34.00, NULL, NULL, '', 'activa', 0, NULL, 'uploads/galerias/imagen_683879cddb5a9.jpg', NULL, '0d4241c1-3c75-11f0-8be1-00d861dd3583'),
('9c9f8794-3c9e-11f0-8be1-00d861dd3583', 'ba7e0661-3229-11f0-90a0-00d861dd3583', 'Japón', 'Paisaje sereno de Japón con arquitectura tradicional, naturaleza armoniosa y una atmósfera cultural única.', '2025-05-31 15:07:19', 25.00, NULL, NULL, 'japan', 'activa', 0, NULL, 'uploads/galerias/imagen_68387827c36e1.jpg', NULL, '0d4241c1-3c75-11f0-8be1-00d861dd3583'),
('a44a7c66-3c9f-11f0-8be1-00d861dd3583', '40709523-3c9f-11f0-8be1-00d861dd3583', 'Mar', 'Mar vasto y tranquilo que inspira paz, inmensidad y conexión con la naturaleza.', '2025-05-29 15:14:42', 34.00, NULL, NULL, '', 'activa', 0, NULL, 'uploads/galerias/imagen_683879e2274b9.jpg', NULL, '0d4241c1-3c75-11f0-8be1-00d861dd3583'),
('b0ff2e9e-3c9f-11f0-8be1-00d861dd3583', '40709523-3c9f-11f0-8be1-00d861dd3583', 'Lago', 'Lago sereno reflejando el paisaje, símbolo de calma, pureza y equilibrio natural.', '2025-05-29 15:15:03', 25.00, NULL, NULL, '', 'activa', 0, NULL, 'uploads/galerias/imagen_683879f774987.jpg', NULL, '0d4241c1-3c75-11f0-8be1-00d861dd3583'),
('b59c5853-3c9e-11f0-8be1-00d861dd3583', 'ba7e0661-3229-11f0-90a0-00d861dd3583', 'Barco', 'Barco navegando en aguas tranquilas, transmitiendo libertad, aventura y conexión con el mar.', '2025-05-28 15:08:01', 23.00, NULL, NULL, 'boat', 'activa', 0, NULL, 'uploads/galerias/imagen_68387851aff58.jpg', NULL, '0d4230d0-3c75-11f0-8be1-00d861dd3583'),
('c57cf8bc-3c9f-11f0-8be1-00d861dd3583', '40709523-3c9f-11f0-8be1-00d861dd3583', 'Helados', 'Variedad de helados coloridos y apetitosos que evocan frescura, dulce placer y diversión.', '2025-05-28 15:15:37', 40.00, NULL, NULL, '', 'inactiva', 0, NULL, 'uploads/galerias/imagen_68387a19d0e01.jpg', NULL, '0d4241c1-3c75-11f0-8be1-00d861dd3583'),
('c8bc8192-3c9e-11f0-8be1-00d861dd3583', 'ba7e0661-3229-11f0-90a0-00d861dd3583', 'Montaña', 'Imponente montaña cubierta de nieve que evoca fuerza, naturaleza y desafío extremo.', '2025-05-29 15:08:33', 12.00, NULL, NULL, '', 'activa', 0, NULL, 'uploads/galerias/imagen_68387871c4394.jpg', NULL, '0d4230d0-3c75-11f0-8be1-00d861dd3583'),
('d546d075-3c9e-11f0-8be1-00d861dd3583', 'ba7e0661-3229-11f0-90a0-00d861dd3583', 'Cielo', 'Cielo despejado con tonos vibrantes que transmiten calma, amplitud y libertad.', '2025-05-31 15:08:54', 25.00, NULL, NULL, '', 'activa', 0, NULL, 'uploads/galerias/imagen_68387886cf549.jpg', NULL, '0d4230d0-3c75-11f0-8be1-00d861dd3583'),
('e06a6221-3c9f-11f0-8be1-00d861dd3583', '40709523-3c9f-11f0-8be1-00d861dd3583', 'Cerezo', 'Flores de cerezo en primavera que representan belleza efímera, paz y renovación natural.', '2025-05-29 15:16:23', 50.00, NULL, NULL, '', 'activa', 0, NULL, 'uploads/galerias/imagen_68387a470818b.jpg', NULL, '0d4241c1-3c75-11f0-8be1-00d861dd3583'),
('e24e2c92-3c9e-11f0-8be1-00d861dd3583', 'ba7e0661-3229-11f0-90a0-00d861dd3583', 'Arbol', 'Árbol frondoso en un entorno natural que simboliza vida, crecimiento y estabilidad.', '2025-05-29 15:09:16', 34.00, NULL, NULL, '', 'activa', 0, NULL, 'uploads/galerias/imagen_6838789cac924.jpg', NULL, '0d4230d0-3c75-11f0-8be1-00d861dd3583'),
('f2c33fb7-3c9e-11f0-8be1-00d861dd3583', 'ba7e0661-3229-11f0-90a0-00d861dd3583', 'Otoño', 'Paisaje otoñal con hojas doradas y rojas que evocan nostalgia, cambio y belleza natural.', '2025-05-31 15:09:44', 12.00, NULL, NULL, '', 'activa', 0, NULL, 'uploads/galerias/imagen_683878b84d987.jpg', NULL, '0d4230d0-3c75-11f0-8be1-00d861dd3583'),
('fc13b177-3c9e-11f0-8be1-00d861dd3583', 'ba7e0661-3229-11f0-90a0-00d861dd3583', 'Flor', 'Flor colorida en plena floración que representa delicadeza, frescura y renovación.', '2025-05-29 15:09:59', 11.00, NULL, NULL, '', 'activa', 0, NULL, 'uploads/galerias/imagen_683878c7e672b.jpg', NULL, '0d4230d0-3c75-11f0-8be1-00d861dd3583');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `licencias`
--

DROP TABLE IF EXISTS `licencias`;
CREATE TABLE `licencias` (
  `id_licencia` char(36) NOT NULL DEFAULT uuid(),
  `nombre_licencia` varchar(50) NOT NULL,
  `descripcion` text DEFAULT NULL,
  `restricciones` text DEFAULT NULL,
  `precio_multiplicador` decimal(4,2) DEFAULT 1.00,
  `uso_comercial` tinyint(1) DEFAULT 0,
  `modificacion_permitida` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `licencias`
--

INSERT INTO `licencias` (`id_licencia`, `nombre_licencia`, `descripcion`, `restricciones`, `precio_multiplicador`, `uso_comercial`, `modificacion_permitida`) VALUES
('3b92023d-0a2f-11f0-b899-a2aa2a40916f', 'Licencia Estándar', 'Permite el uso personal y editorial de la imagen.', 'No permite uso comercial ni modificación.', 1.00, 0, 0);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `metodos_pago`
--

DROP TABLE IF EXISTS `metodos_pago`;
CREATE TABLE `metodos_pago` (
  `id_metodo` char(36) NOT NULL DEFAULT uuid(),
  `id_usuario` char(36) NOT NULL,
  `tipo_metodo` varchar(50) NOT NULL,
  `identificador_externo` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
CREATE TABLE `usuarios` (
  `id_usuario` char(36) NOT NULL DEFAULT uuid(),
  `nombre` varchar(50) NOT NULL,
  `apellido1` varchar(50) NOT NULL,
  `apellido2` varchar(50) DEFAULT NULL,
  `email` varchar(100) NOT NULL,
  `contrasena_hash` varchar(255) NOT NULL,
  `tipo_usuario` enum('fotografo','comprador','admin') NOT NULL,
  `fecha_registro` timestamp NULL DEFAULT current_timestamp(),
  `pais` varchar(50) DEFAULT NULL,
  `ultima_conexion` timestamp NULL DEFAULT NULL,
  `estado_cuenta` enum('activo','suspendido','inactivo') DEFAULT 'activo',
  `verificacion_email` tinyint(1) DEFAULT 0,
  `imagen_perfil` varchar(255) DEFAULT NULL,
  `instagram` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id_usuario`, `nombre`, `apellido1`, `apellido2`, `email`, `contrasena_hash`, `tipo_usuario`, `fecha_registro`, `pais`, `ultima_conexion`, `estado_cuenta`, `verificacion_email`, `imagen_perfil`, `instagram`) VALUES
('40709523-3c9f-11f0-8be1-00d861dd3583', 'Artista', 'Apellido1', 'Apellido2', 'artista@gmail.com', '$2y$10$Tn8DrBhucjw8FJuqMo/aweI2x3.n7vF75.6JK76RG//uqRyifIMgO', 'fotografo', '2025-05-29 15:11:54', 'Argentina', NULL, 'activo', 1, 'uploads/perfiles/perfil_683879604c5c4.jpg', '@RobertoLarcos'),
('ba7e0661-3229-11f0-90a0-00d861dd3583', 'Vítor', 'Ferreira', 'Gomes', 'fotografo@gmail.com', '$2y$10$nbz1W6VFjzZqsL6aU.6bd.fBRRR2Tvp1A4h4WDxePkRllI2ORajdO', 'fotografo', '2025-05-16 07:45:25', 'España', NULL, 'activo', 1, 'uploads/perfiles/perfil_6838790e4ae45.jpg', '@Rivolta'),
('d8f27c00-3bd8-11f0-b22d-00d861dd3583', 'comprador', 'apellido1', 'apellido2', 'comprador@gmail.com', '$2y$10$ZtuPXXq8aBmrLOafBJ0tnef7ENkGlVxKeEIUB4NQIe/i.0uomQVTK', 'comprador', '2025-05-28 15:31:38', 'España', NULL, 'activo', 1, 'uploads/perfiles/perfil_68383a860cf56.jpg', '@comprador');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `ventas`
--

DROP TABLE IF EXISTS `ventas`;
CREATE TABLE `ventas` (
  `id_venta` char(36) NOT NULL DEFAULT uuid(),
  `id_comprador` char(36) NOT NULL,
  `fecha_venta` timestamp NULL DEFAULT current_timestamp(),
  `precio_total` decimal(10,2) NOT NULL,
  `estado_venta` enum('completada','pendiente','cancelada') DEFAULT 'pendiente',
  `metodo_pago` varchar(50) DEFAULT NULL,
  `referencia_pago` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `categorias`
--
ALTER TABLE `categorias`
  ADD PRIMARY KEY (`id_categoria`),
  ADD UNIQUE KEY `nombre_categoria` (`nombre_categoria`),
  ADD KEY `id_padre` (`id_padre`);

--
-- Indices de la tabla `detalle_venta`
--
ALTER TABLE `detalle_venta`
  ADD PRIMARY KEY (`id_detalle`),
  ADD KEY `id_fotografia` (`id_fotografia`),
  ADD KEY `id_licencia` (`id_licencia`),
  ADD KEY `idx_detalle_venta` (`id_venta`);

--
-- Indices de la tabla `fotografias`
--
ALTER TABLE `fotografias`
  ADD PRIMARY KEY (`id_fotografia`),
  ADD KEY `idx_fotografia_fotografo` (`id_fotografo`),
  ADD KEY `idx_fotografia_categoria` (`id_categoria`);

--
-- Indices de la tabla `licencias`
--
ALTER TABLE `licencias`
  ADD PRIMARY KEY (`id_licencia`),
  ADD UNIQUE KEY `nombre_licencia` (`nombre_licencia`);

--
-- Indices de la tabla `metodos_pago`
--
ALTER TABLE `metodos_pago`
  ADD PRIMARY KEY (`id_metodo`),
  ADD KEY `id_usuario` (`id_usuario`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id_usuario`) USING BTREE,
  ADD UNIQUE KEY `email` (`email`),
  ADD KEY `idx_usuario_email` (`email`);

--
-- Indices de la tabla `ventas`
--
ALTER TABLE `ventas`
  ADD PRIMARY KEY (`id_venta`),
  ADD KEY `idx_venta_comprador` (`id_comprador`);

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `categorias`
--
ALTER TABLE `categorias`
  ADD CONSTRAINT `categorias_ibfk_1` FOREIGN KEY (`id_padre`) REFERENCES `categorias` (`id_categoria`);

--
-- Filtros para la tabla `detalle_venta`
--
ALTER TABLE `detalle_venta`
  ADD CONSTRAINT `detalle_venta_ibfk_1` FOREIGN KEY (`id_venta`) REFERENCES `ventas` (`id_venta`),
  ADD CONSTRAINT `detalle_venta_ibfk_2` FOREIGN KEY (`id_fotografia`) REFERENCES `fotografias` (`id_fotografia`),
  ADD CONSTRAINT `detalle_venta_ibfk_3` FOREIGN KEY (`id_licencia`) REFERENCES `licencias` (`id_licencia`);

--
-- Filtros para la tabla `fotografias`
--
ALTER TABLE `fotografias`
  ADD CONSTRAINT `fotografias_ibfk_1` FOREIGN KEY (`id_fotografo`) REFERENCES `usuarios` (`id_usuario`),
  ADD CONSTRAINT `fotografias_ibfk_2` FOREIGN KEY (`id_categoria`) REFERENCES `categorias` (`id_categoria`);

--
-- Filtros para la tabla `metodos_pago`
--
ALTER TABLE `metodos_pago`
  ADD CONSTRAINT `metodos_pago_ibfk_1` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id_usuario`);

--
-- Filtros para la tabla `ventas`
--
ALTER TABLE `ventas`
  ADD CONSTRAINT `ventas_ibfk_1` FOREIGN KEY (`id_comprador`) REFERENCES `usuarios` (`id_usuario`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
