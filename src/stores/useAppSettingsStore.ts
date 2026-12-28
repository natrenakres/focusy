import { useStorage } from "@vueuse/core";

export type AppSettings = {
    weeklyHours: number;
    dailyHours?: number;
    lunchBreak: number; // in minutes
    pomodoroTimeSec: number;
    openPipOnStart?: boolean; // missing in settings saved by older versions
    compactPip?: boolean; // missing in settings saved by older versions
}

const appSettings = useStorage<AppSettings>("focusy:appSettings", {
    weeklyHours: import.meta.env.VITE_WEEKLY_HOURS ? parseInt(import.meta.env.VITE_WEEKLY_HOURS) : 40,
    dailyHours: import.meta.env.VITE_DAILY_HOURS ? parseInt(import.meta.env.VITE_DAILY_HOURS) : 8,
    lunchBreak: import.meta.env.VITE_LUNCH_BREAK ? parseInt(import.meta.env.VITE_LUNCH_BREAK) : 30,
    pomodoroTimeSec: import.meta.env.VITE_POMODORO_TIME_SEC ? parseInt(import.meta.env.VITE_POMODORO_TIME_SEC) : 25,
    openPipOnStart: false,
    compactPip: false
});


export function useAppSettings() {

    function updateAppSettings(newSettings: Partial<AppSettings>) {
        appSettings.value.weeklyHours = newSettings.weeklyHours ?? appSettings.value.weeklyHours;
        appSettings.value.dailyHours = newSettings.dailyHours ?? appSettings.value.dailyHours;
        appSettings.value.lunchBreak = newSettings.lunchBreak ?? appSettings.value.lunchBreak;
        appSettings.value.pomodoroTimeSec =  newSettings.pomodoroTimeSec ?? appSettings.value.pomodoroTimeSec;
        appSettings.value.openPipOnStart = newSettings.openPipOnStart ?? appSettings.value.openPipOnStart;
        appSettings.value.compactPip = newSettings.compactPip ?? appSettings.value.compactPip;
    }

    return {
        appSettings,
        updateAppSettings    
    };
}


