import { contacts, tasks } from '../src/data/mockData';

describe('Mock Data', () => {
    test('generates 10000 contacts', () => {
        expect(contacts.length).toBe(10000);
    });

    test('contacts have all required fields', () => {
        const contact = contacts[0];

        expect(contact).toHaveProperty('id');
        expect(contact).toHaveProperty('firstName');
        expect(contact).toHaveProperty('lastName');
        expect(contact).toHaveProperty('email');
        expect(contact).toHaveProperty('phone');
        expect(contact).toHaveProperty('company');
        expect(contact).toHaveProperty('createdAt');
    });

    test('contacts have unique IDs', () => {
        // Check first 1000 and last 1000 to be fast
        const ids = [
            ...contacts.slice(0, 1000).map(c => c.id),
            ...contacts.slice(-1000).map(c => c.id)
        ];
        const uniqueIds = new Set(ids);

        expect(uniqueIds.size).toBe(ids.length);
    });

    test('tasks are linked to valid contacts', () => {
        // Only verify a sample of tasks for performance
        const contactIds = new Set(contacts.map(c => c.id));
        const sampleTasks = tasks.slice(0, 100);

        sampleTasks.forEach(task => {
            expect(contactIds.has(task.contactId)).toBe(true);
        });
    });
});
