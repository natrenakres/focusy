<script setup lang="ts">
    import { computed, ref } from 'vue';
    import { IconArrowsSort, IconSortAscending, IconSortDescending } from '@tabler/icons-vue';
    import type { Project } from '@/stores/useProjectsStore';
    import { taskPriorities, type TaskPriority } from '@/stores/useTaskStore';
    import { Button } from './ui/button';
    import { ButtonGroup } from './ui/button-group';
    import { ItemGroup } from './ui/item';
    import TaskItem from './TaskItem.vue';

    const { project } = defineProps<{
        project: Project
    }>()

    type SortMode = 'default' | 'asc' | 'desc';

    const sortOptions = {
        default: { label: 'Priority', icon: IconArrowsSort, next: 'asc' },
        asc: { label: 'P0 first', icon: IconSortAscending, next: 'desc' },
        desc: { label: 'P2 first', icon: IconSortDescending, next: 'default' },
    } as const;

    // Empty selection means no filter: every priority is shown.
    const selectedPriorities = ref<TaskPriority[]>([]);
    const sortMode = ref<SortMode>('default');
    const sortOption = computed(() => sortOptions[sortMode.value]);

    function togglePriority(priority: TaskPriority) {
        selectedPriorities.value = selectedPriorities.value.includes(priority)
            ? selectedPriorities.value.filter((item) => item !== priority)
            : [...selectedPriorities.value, priority];
    }

    const visibleTasks = computed(() => {
        const selected = selectedPriorities.value;
        const direction = { default: 0, asc: 1, desc: -1 }[sortMode.value];

        return project.tasks
            .filter((task) => selected.length === 0 || selected.includes(task.priority))
            .sort((a, b) => {
                // Completed tasks always stay at the bottom
                const completedOrder = Number(a.status === 'completed') - Number(b.status === 'completed');
                if (completedOrder !== 0) return completedOrder;

                // Ties keep insertion order (sort is stable)
                return direction * (taskPriorities.indexOf(a.priority) - taskPriorities.indexOf(b.priority));
            });
    });

</script>

<template>
    <div class="flex w-full max-w-md flex-col gap-4">
        <div v-if="project.tasks.length > 0" class="flex items-center justify-between gap-2">
            <ButtonGroup aria-label="Filter by priority">
                <Button v-for="priority in taskPriorities" :key="priority" size="sm"
                    :variant="selectedPriorities.includes(priority) ? 'default' : 'outline'"
                    :aria-pressed="selectedPriorities.includes(priority)" @click="togglePriority(priority)">
                    {{ priority }}
                </Button>
            </ButtonGroup>
            <Button variant="outline" size="sm" :aria-label="`Sort by priority: ${sortMode === 'default' ? 'off' : sortOption.label}`"
                @click="sortMode = sortOption.next">
                <component :is="sortOption.icon" />
                {{ sortOption.label }}
            </Button>
        </div>
        <div v-if="project.tasks.length > 0 && visibleTasks.length === 0"
            class="flex flex-col items-center gap-2 py-6 text-sm text-muted-foreground">
            <p>No tasks match the selected priorities.</p>
            <Button variant="secondary" size="sm" @click="selectedPriorities = []">Clear filter</Button>
        </div>
        <ItemGroup v-else class="gap-2">
            <template v-for="task in visibleTasks" :key="task.id">
                <TaskItem :task="task" />                
            </template>
        </ItemGroup>

    </div>

</template>
