# 📋 Resumen de Configuración Docker - CampusLab

## 🎉 ¿Qué se Ha Configurado?

Se ha completado la configuración de Docker para tu aplicación CampusLab con soporte para desarrollo local y despliegue en AWS EC2.

---

## 📁 Archivos Creados/Modificados

### Dockerfiles
- ✅ `backend/Dockerfile` - Multi-stage build para Java/Spring Boot
- ✅ `Frontend/Dockerfile` - Build y runtime para Angular
- ✅ `backend/application-docker.yml` - Configuración de Spring para Docker

### Configuración Docker Compose
- ✅ `compose.yml` - Orquestación completa con:
  - PostgreSQL
  - RabbitMQ
  - Kafka
  - 5 Microservicios Backend (Bookings, Catalog, Audit, Notify, Report)
  - Frontend Angular

### Archivos .dockerignore
- ✅ `backend/.dockerignore` - Optimización de tamaño de imagen backend
- ✅ `Frontend/.dockerignore` - Optimización de tamaño de imagen frontend

### Archivos de Configuración
- ✅ `.env` - Variables de entorno para EC2 (IP: 32.192.223.53)
- ✅ `.env.example` - Plantilla de variables de entorno

### Scripts de Automatización
- ✅ `docker-init.ps1` - Script PowerShell para Windows
- ✅ `docker-init.sh` - Script Bash para Linux/Mac
- ✅ `ec2-deploy.sh` - Script automatizado de despliegue en EC2

---

## 🚀 Guía Rápida de Uso

### Para Desarrollo Local (Windows)

```powershell
# Ejecutar desde PowerShell
.\docker-init.ps1

# O manualmente:
docker-compose up -d



## 🏗️ Arquitectura Configurada

```
┌─────────────────────────────────────────────────────────────┐
│                    DOCKER COMPOSE NETWORK                   │
│              (campuslab-network - bridge)                   │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                      CONTENEDORES                           │
├─────────────────────────────────────────────────────────────┤
│ 📊 INFRAESTRUCTURA                                          │
│  • postgres (5432) - Base de datos                         │
│  • rabbitmq (5672, 15672) - Message broker                │
│  • kafka (9092) - Event streaming                         │
├─────────────────────────────────────────────────────────────┤
│ 🔧 MICROSERVICIOS BACKEND (Spring Boot 4.1.1, Java 21)     │
│  • ms-campuslab-bookings (8082) - Gestión de reservas    │
│  • ms-campuslab-catalog (8081) - Catálogo de recursos    │
│  • ms-campuslab-audit (8083) - Auditoría                 │
│  • ms-campuslab-notify (8084) - Notificaciones           │
│  • ms-campuslab-report (8085) - Reportería               │
├─────────────────────────────────────────────────────────────┤
│ 🖥️  FRONTEND (Angular 21)                                   │
│  • frontend (4200) - Portal web                           │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔧 Características Implementadas

### Docker Compose
- ✅ Multi-stage builds para optimizar tamaño de imágenes
- ✅ Health checks para todos los servicios
- ✅ Volúmenes persistentes para datos
- ✅ Red personalizada (campuslab-network)
- ✅ Dependencias entre servicios configuradas
- ✅ Variables de entorno parametrizadas
- ✅ Restart policies (unless-stopped)

### Backend (Java/Spring Boot)
- ✅ Configuración para Docker con profile `docker`
- ✅ PostgreSQL como base de datos
- ✅ Kafka para eventos
- ✅ RabbitMQ para comandos
- ✅ Maven multi-módulo
- ✅ JRE Alpine para tamaño mínimo

### Frontend (Angular)
- ✅ Build multi-stage con Node.js
- ✅ Servidor Express para servir la app
- ✅ SSR compatible
- ✅ Variables de entorno para API_URL
- ✅ Alpine Linux para tamaño mínimo


## 🔐 Credenciales Predeterminadas

```
Oracle:
  Contraseña: CampusLab2026!
  Base de datos: oracle-db

RabbitMQ:
  Usuario: guest
  Contraseña: guest
```
