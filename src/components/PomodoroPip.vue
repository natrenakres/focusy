<script lang="ts" setup>
    import { IconPlayerPause, IconPlayerPlay, IconPlayerSkipForward } from "@tabler/icons-vue";
    import type { PomodoroState, PomodoroStatus } from "@/features/usePomodoro";
    import { Button } from "./ui/button";

    defineProps<{
        status: PomodoroStatus;
        statePomodoro: PomodoroState;
        formattedTime: string;
    }>();

    defineEmits<{
        (e: "toggle"): void;
        (e: "skip"): void;
    }>();
</script>

<!-- Below the pip-compact height (see style.css) everything moves onto a single row. -->
<template>
    <div class="flex h-screen w-screen flex-col items-center justify-center gap-[4vh] pip-compact:flex-row pip-compact:justify-between pip-compact:gap-2 pip-compact:px-3 overflow-hidden text-white"
        :class="statePomodoro === 'pomodoro' ? 'bg-accent' : 'bg-primary'">
        <span class="text-[min(30vw,50vh)] pip-compact:text-[min(17vw,70vh)] font-bold leading-none tabular-nums">{{ formattedTime }}</span>
        <div class="flex items-center justify-center gap-4 pip-compact:gap-1">
            <Button @click="$emit('toggle')" :aria-label="status === 'start' ? 'Pause' : 'Start'" :class="[
                'font-bold p-2 rounded-md cursor-pointer pip-compact:size-8',
                statePomodoro !== 'pomodoro' ? 'bg-warning hover:bg-warning hover:underline text-dark' : 'bg-primary text-light']">
                <span class="pip-compact:hidden">{{ status === "start" ? "PAUSE" : "START" }}</span>
                <component :is="status === 'start' ? IconPlayerPause : IconPlayerPlay" class="hidden pip-compact:block" />
            </Button>
            <Button v-if="status === 'start'"
                class="bg-transparent hover:bg-transparent cursor-pointer pip-compact:size-8"
                aria-label="Skip"
                @click="$emit('skip')" variant="outline" size="icon-lg">
                <IconPlayerSkipForward />
            </Button>
        </div>
    </div>
</template>
