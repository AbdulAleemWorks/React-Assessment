// Simple arrays to generate random names
const firstNames = [
    'James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda',
    'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica',
    'Thomas', 'Sarah', 'Charles', 'Karen', 'Christopher', 'Nancy', 'Daniel', 'Lisa',
    'Matthew', 'Betty', 'Anthony', 'Margaret', 'Mark', 'Sandra', 'Donald', 'Ashley',
    'Steven', 'Kimberly', 'Paul', 'Emily', 'Andrew', 'Donna', 'Joshua', 'Michelle'
];

const lastNames = [
    'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
    'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson',
    'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson',
    'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker'
];

const companies = [
    'Tech Solutions', 'Digital Dreams', 'Cloud Nine Inc', 'Data Systems',
    'Web Wizards', 'App Factory', 'Code Masters', 'Pixel Perfect',
    'Smart Solutions', 'Future Tech', 'Innovation Labs', 'Creative Minds'
];

// Helper to pick random item from array
function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

// Generate 10000 contacts
function generateContacts() {
    const contacts = [];

    for (let i = 1; i <= 10000; i++) {
        const firstName = pickRandom(firstNames);
        const lastName = pickRandom(lastNames);

        contacts.push({
            id: i,
            firstName,
            lastName,
            email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@email.com`,
            phone: `+1-${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
            company: pickRandom(companies),
            createdAt: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString()
        });
    }

    return contacts;
}

// Generate some sample tasks
function generateTasks(contacts) {
    const tasks = [];
    const taskTitles = [
        'Follow up call', 'Send proposal', 'Schedule meeting', 'Review contract',
        'Send invoice', 'Product demo', 'Quarterly review', 'Birthday reminder'
    ];

    // Create 2-3 tasks for first 50 contacts
    let taskId = 1;
    for (let i = 0; i < 50; i++) {
        const numTasks = Math.floor(Math.random() * 3) + 1;

        for (let j = 0; j < numTasks; j++) {
            tasks.push({
                id: taskId++,
                contactId: contacts[i].id,
                title: pickRandom(taskTitles),
                description: 'Task description goes here',
                completed: Math.random() > 0.7,
                priority: pickRandom(['low', 'medium', 'high']),
                dueDate: new Date(2025, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(),
                createdAt: new Date().toISOString()
            });
        }
    }

    return tasks;
}

// Create the data once
export const contacts = generateContacts();
export const tasks = generateTasks(contacts);
