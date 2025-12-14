import { render, screen, fireEvent } from '@testing-library/react';
import TaskForm from '../src/components/TaskForm';

describe('TaskForm', () => {
    const mockOnSubmit = jest.fn();
    const mockOnCancel = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('renders new task form with empty fields', () => {
        render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

        expect(screen.getByText('New Task')).toBeInTheDocument();
        expect(screen.getByLabelText(/title/i)).toHaveValue('');
        expect(screen.getByLabelText(/description/i)).toHaveValue('');
    });

    test('shows validation error when title is empty', () => {
        render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

        // Click submit without entering title
        fireEvent.click(screen.getByText('Create Task'));

        expect(screen.getByText('Title is required')).toBeInTheDocument();
        expect(mockOnSubmit).not.toHaveBeenCalled();
    });

    test('shows validation error for short title', () => {
        render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

        const titleInput = screen.getByLabelText(/title/i);
        fireEvent.change(titleInput, { target: { value: 'ab' } });
        fireEvent.click(screen.getByText('Create Task'));

        expect(screen.getByText('Title must be at least 3 characters')).toBeInTheDocument();
    });

    test('submits form with valid data', () => {
        render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

        fireEvent.change(screen.getByLabelText(/title/i), { target: { value: 'Test Task' } });
        fireEvent.change(screen.getByLabelText(/description/i), { target: { value: 'Test Description' } });
        fireEvent.click(screen.getByText('Create Task'));

        expect(mockOnSubmit).toHaveBeenCalledWith(
            expect.objectContaining({
                title: 'Test Task',
                description: 'Test Description',
                priority: 'medium',
                completed: false
            })
        );
    });

    test('calls onCancel when Cancel button is clicked', () => {
        render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

        fireEvent.click(screen.getByText('Cancel'));

        expect(mockOnCancel).toHaveBeenCalled();
    });

    test('renders edit form with existing task data', () => {
        const existingTask = {
            title: 'Existing Task',
            description: 'Existing Description',
            priority: 'high'
        };

        render(<TaskForm task={existingTask} onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

        expect(screen.getByText('Edit Task')).toBeInTheDocument();
        expect(screen.getByLabelText(/title/i)).toHaveValue('Existing Task');
        expect(screen.getByLabelText(/description/i)).toHaveValue('Existing Description');
    });
});
