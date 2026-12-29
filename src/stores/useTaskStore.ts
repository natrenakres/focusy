import { computed, type Ref } from "vue";
import { useStorage } from "@vueuse/core";

export type TaskStatus = 'not_started' | 'in_progress' | 'completed'
export const taskPriorities = ["P0", "P1", "P2"] as const;
export type TaskPriority = typeof taskPriorities[number];
export const DEFAULT_TASK_PRIORITY: TaskPriority = "P2";

export interface Task {
    id: string;
    title: string;
    description?: string;
    projectId?: string;
    estimatedPomodoroCount: number;
    pomodoroCount: number;
    isActive: boolean;    
    status: TaskStatus;    
    priority: TaskPriority;
}



const taskList: Ref<Task[]> = useStorage<Array<Task>>('task-list', []);

export default function useTaskStore() {
    const taskCount = computed(() => taskList.value.length)

    async function createNewTask(taskData: Omit<Task, 'id' | 'status'>) {
        const newTask: Task = {
            ...taskData,
            id: `task-${Date.now()}`,
            estimatedPomodoroCount: taskData.estimatedPomodoroCount,
            pomodoroCount: taskData.pomodoroCount ?? 0,
            status: "not_started"
        }

        taskList.value.push(newTask);
        return newTask;
    }

    
    

    return {
        taskList,
        taskCount,
        //actions       
        createNewTask,        
    }
}
