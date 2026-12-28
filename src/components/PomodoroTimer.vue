<script lang="ts" setup>    
    import { watch } from "vue";
    import { toast } from "vue-sonner";
    import usePomodoro from "../features/usePomodoro";
    import { isPipSupported, useDocumentPip } from "@/features/useDocumentPip";
    import { useAppSettings } from "@/stores/useAppSettingsStore.ts";
    import { IconPictureInPicture, IconPlayerSkipForward } from "@tabler/icons-vue";
    import Button from "./ui/button/Button.vue";
    import PomodoroPip from "./PomodoroPip.vue";

    const { appSettings } = useAppSettings();
    const emit = defineEmits<{
        (e: "pomodoro-completed"): void;
    }>();

    const { status, statePomodoro, formattedTime, handlePomodoroToggle, nextState, setPomodoroState, tick } = usePomodoro({
        pomodoroTimeSec: () => appSettings.value.pomodoroTimeSec ?? import.meta.env.VITE_POMODORO_TIME_SEC,
        shortBreakTimeSec: import.meta.env.VITE_SHORT_BREAK_TIME_SEC,
        longBreakTimeSec: import.meta.env.VITE_LONG_BREAK_TIME_SEC,
        onPomodoroCompleted: () => emit("pomodoro-completed"),
    });

    const { pipWindow, open: openPip, close: closePip } = useDocumentPip();

    async function handleOpenPip() {
        try {
            await openPip(appSettings.value.compactPip ? { width: 240, height: 60 } : { width: 300, height: 180 });
        } catch (e) {
            console.error("Picture-in-picture error:", e);
            toast.error("Could not open picture-in-picture mode.");
        }
    }

    // Opening PiP needs a user click, so the START button is the moment to do it.
    function handleCardToggle() {
        handlePomodoroToggle();
        if (status.value === "start" && isPipSupported && appSettings.value.openPipOnStart) {
            handleOpenPip();
        }
    }

    // Browsers throttle timers in hidden tabs, so while PiP is open the countdown
    // is also driven by the always-visible PiP window's own timer.
    watch(pipWindow, (pip, _prev, onCleanup) => {
        if (!pip) return;
        const id = pip.setInterval(tick, 1000);
        onCleanup(() => pip.clearInterval(id));
    });
</script>

<template>
    <template v-if="pipWindow">
        <div class="flex flex-col items-center justify-center gap-4 max-w-86.5 min-h-67 p-4 rounded-md border border-dashed text-muted-foreground">
            <IconPictureInPicture class="size-8" />
            <p class="text-sm">Timer is in picture-in-picture mode</p>
            <Button class="cursor-pointer" variant="outline" @click="closePip">Bring back</Button>
        </div>
        <Teleport :to="pipWindow.document.body">
            <PomodoroPip :status="status" :state-pomodoro="statePomodoro" :formatted-time="formattedTime"
                @toggle="handlePomodoroToggle" @skip="nextState" />
        </Teleport>
    </template>
    <div v-else
        class="flex flex-col items-center bg-accent max-w-86.5 p-4 text-light text-white rounded-md" 
        :class="statePomodoro !== 'pomodoro' ? 'bg-primary' : ''">    
        <header class="flex gap-1 justify-start">
            <Button @click="setPomodoroState('pomodoro')" :class="[
                'font-bold p-1 m-1 bg-transparent hover:bg-transparent hover:underline text-sm cursor-pointer',
                statePomodoro === 'pomodoro' ? 'font-bold bg-gray-200 hover:bg-gray-300 text-black' : '']">Pomodoro</Button>
            <Button @click="setPomodoroState('shortBreak')" :class="[
                'p-1 m-1 bg-transparent hover:bg-transparent hover:underline text-sm cursor-pointer',
                statePomodoro === 'shortBreak' ? 'font-bold bg-gray-200 hover:bg-gray-300 text-black' : '']">Short Break</Button>
            <Button @click="setPomodoroState('longBreak')" :class="[
                'p-1 m-1 bg-transparent hover:bg-transparent hover:underline text-sm cursor-pointer',
                statePomodoro === 'longBreak' ? 'font-bold bg-gray-200 text-black' : ''
                ]">Long Break</Button>
        </header>
        <div class="w-full h-full flex justify-center items-center p-10">
            <span class="text-[6.25rem] font-bold leading-18">{{ formattedTime }}</span>
        </div>
        <div class="flex justify-center items-center gap-4">
            <Button @click="handleCardToggle" :class="[
                'bg-primary text-light font-bold p-2 rounded-md cursor-pointer',
                statePomodoro !== 'pomodoro' ? 'bg-warning hover:bg-warning hover:underline text-dark font-bold' : '']" 
               >
                {{ status === "start" ? "PAUSE" :  "START"}}
            </Button>
            <Button v-if="status === 'start'" 
                class="bg-transparent hover:bg-transparent cursor-pointer" 
                @click="nextState" variant="outline" size="icon-lg">
                <IconPlayerSkipForward />
            </Button>
            <Button v-if="isPipSupported"
                class="bg-transparent hover:bg-transparent cursor-pointer"
                aria-label="Open picture-in-picture" title="Picture-in-picture"
                @click="handleOpenPip" variant="outline" size="icon-lg">
                <IconPictureInPicture />
            </Button>
        </div>
    </div>
</template>
