<script lang="ts" setup>
    import { ref, computed } from 'vue';
    import type { Task, TaskPriority } from '../stores/useTaskStore';    
    import { IconCircleCheck, IconDotsVertical } from '@tabler/icons-vue';
    import { useProjectsStore } from '@/stores/useProjectsStore';
    import Button from './ui/button/Button.vue';    
    import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from './ui/item';
    import { Badge, type BadgeVariants } from './ui/badge';
    import { Dialog, DialogTitle, DialogTrigger, DialogContent, DialogHeader, DialogDescription } from './ui/dialog';
    import TaskItemForm from './TaskItemForm.vue';

    const { task } = defineProps<{
        task: Task
    }>();
    const { setActiveTask } = useProjectsStore();
    
    let isOpen = ref(false);     

    function callback(open: boolean) {
        isOpen.value = open;
    }

    const isCompleted = computed(() => task.status === "completed");
    const priorityVariants: Record<TaskPriority, BadgeVariants["variant"]> = {
        P0: "destructive",
        P1: "default",
        P2: "secondary",
    };
    const isActive = computed(()=>  task.isActive);

    function setIsActive() {
        if (isCompleted.value) return;
        setActiveTask(task.id);
    }

    function setIsCompleted() {
        if(task.status === "completed")
            task.status = "not_started"
        else {
            task.status = "completed";
            task.isActive = false;
        }
    }
   

</script>


<template>   
    <Item :variant="isCompleted ? 'muted' : 'outline' " 
          :class="isActive ? 'border-s-4 border-s-black cursor-pointer' : 'cursor-pointer'" 
          @click="setIsActive" >
        <ItemMedia>
            <Button @click.stop="setIsCompleted" variant="outline" size="icon" aria-label="Complete Task">
                <IconCircleCheck />
            </Button>
        </ItemMedia>
        <ItemContent>
            <ItemTitle :class="isCompleted ? 'line-through' : '' ">
                <Badge :variant="isCompleted ? 'outline' : priorityVariants[task.priority]">{{ task.priority }}</Badge>
                {{ task.title }} 
                <Badge :variant="isCompleted ? 'outline' : 'secondary'">{{task.pomodoroCount}}</Badge> 
                <Badge :variant="isCompleted ? 'outline' : 'default'">{{ task.estimatedPomodoroCount }}</Badge></ItemTitle>
            <ItemDescription v-if="task.description" :class="isCompleted ? 'line-through' : ''" >{{ task.description }}</ItemDescription>
        </ItemContent>
        <ItemActions>
            <Dialog v-model:open="isOpen">
                <DialogTrigger as-child>
                    <Button variant="outline" size="icon" aria-label="Edit Task">
                        <IconDotsVertical />
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit: {{ task.title }}</DialogTitle>
                        <DialogDescription>Edit task and save. You can also delete the task from project.</DialogDescription>
                    </DialogHeader>
                    <TaskItemForm @update:open="callback" :task="task" />
                </DialogContent>
            </Dialog>            
        </ItemActions>        
    </Item>        
    
</template>
