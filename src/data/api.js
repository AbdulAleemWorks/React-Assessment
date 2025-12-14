import { contacts as initialContacts, tasks as initialTasks } from './mockData';

// Store data in memory (will reset on page refresh)
let contactsData = [...initialContacts];
let tasksData = [...initialTasks];
let nextTaskId = tasksData.length + 1;

// Simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Simulate random failure (10% chance)
const maybeFailWithChance = (failureRate = 0.1) => {
    if (Math.random() < failureRate) {
        throw new Error('Network error - please try again');
    }
};

// CONTACTS API
export async function getContacts({ search = '', sortBy = 'firstName', page = 1, pageSize = 20 }) {
    await delay(300);
    maybeFailWithChance();

    let filtered = [...contactsData];

    // Search filter
    if (search) {
        const searchLower = search.toLowerCase();
        filtered = filtered.filter(contact =>
            contact.firstName.toLowerCase().includes(searchLower) ||
            contact.lastName.toLowerCase().includes(searchLower) ||
            contact.email.toLowerCase().includes(searchLower)
        );
    }

    // Sort
    filtered.sort((a, b) => {
        if (sortBy === 'firstName') {
            return a.firstName.localeCompare(b.firstName);
        } else if (sortBy === 'lastName') {
            return a.lastName.localeCompare(b.lastName);
        } else if (sortBy === 'createdAt') {
            return new Date(b.createdAt) - new Date(a.createdAt);
        }
        return 0;
    });

    // Paginate
    const start = (page - 1) * pageSize;
    const paginatedContacts = filtered.slice(start, start + pageSize);

    return {
        contacts: paginatedContacts,
        total: filtered.length,
        page,
        pageSize,
        totalPages: Math.ceil(filtered.length / pageSize)
    };
}

// TASKS API
export async function getTasksForContact(contactId) {
    await delay(200);
    maybeFailWithChance();

    return tasksData.filter(task => task.contactId === contactId);
}

export async function createTask(taskData) {
    await delay(300);
    maybeFailWithChance();

    const newTask = {
        ...taskData,
        id: nextTaskId++,
        createdAt: new Date().toISOString()
    };

    tasksData.push(newTask);
    return newTask;
}

export async function updateTask(taskId, updates) {
    await delay(300);
    maybeFailWithChance();

    const index = tasksData.findIndex(t => t.id === taskId);
    if (index === -1) throw new Error('Task not found');

    tasksData[index] = { ...tasksData[index], ...updates };
    return tasksData[index];
}

export async function deleteTask(taskId) {
    await delay(300);
    maybeFailWithChance();

    const index = tasksData.findIndex(t => t.id === taskId);
    if (index === -1) throw new Error('Task not found');

    tasksData.splice(index, 1);
    return { success: true };
}
