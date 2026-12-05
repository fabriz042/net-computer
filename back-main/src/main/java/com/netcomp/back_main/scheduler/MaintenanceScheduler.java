package com.netcomp.back_main.scheduler;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
@EnableScheduling
public class MaintenanceScheduler {

    private static final Logger log = LoggerFactory.getLogger(MaintenanceScheduler.class);

    // Tarea 1: Limpieza de carritos abandonados todos los días a las 03:00 AM
    @Scheduled(cron = "0 0 3 * * *")
    public void limpiarCarritosInactivos() {
        log.info("[CRON] Ejecutando limpieza automática de carritos inactivos - {}", LocalDateTime.now());
    }

    // Tarea 2: Verificación preventiva de stock crítico todos los días a las 07:00 AM
    @Scheduled(cron = "0 0 7 * * *")
    public void verificarStockCritico() {
        log.info("[CRON] Ejecutando auditoría programada de inventario - {}", LocalDateTime.now());
    }

    // Tarea 3: Respaldo lógico programado cada domingo a las 02:00 AM
    @Scheduled(cron = "0 0 2 * * SUN")
    public void generarRespaldoProgramado() {
        log.info("[CRON] Iniciando tarea programada de respaldo de datos - {}", LocalDateTime.now());
    }
}
