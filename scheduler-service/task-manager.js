const tasks = new Map();

module.exports = {
    createTask: ({ id, name }) => {
        if (tasks.has(id)) return false;
        tasks.set(id, { id, name, isRunning: false });
        return true;
    },
    deleteTask: (id) => {
        if(!tasks.has(id)) return false;
        tasks.delete(id);
    },
    getAllTasks: () => {
        return Array.from(tasks.values());
    },
    getRunningTasks: () => {
        return Array.from(tasks.values()).filter(task => task.isRunning);
    },
    setTaskRunning: (id, isRunning) => {
        const task = tasks.get(id);
        if (!task) return false;
        task.isRunning = isRunning;
    }
}