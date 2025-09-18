import Todo from '../models/Todo.js';
import User from '../models/User.js';

// @desc    Get all todos for a user
// @route   GET /api/todos
// @access  Private
const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Add a new todo
// @route   POST /api/todos
// @access  Private
const addTodo = async (req, res) => {
  const { text, points } = req.body;

  try {
    const newTodo = new Todo({
      text,
      points,
      user: req.user.id,
    });

    const todo = await newTodo.save();
    res.status(201).json(todo);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Update a todo (e.g., mark as complete)
// @route   PUT /api/todos/:id
// @access  Private
const updateTodo = async (req, res) => {
  try {
    let todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ msg: 'Todo not found' });
    }

    // Make sure user owns the todo
    if (todo.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    // Only update the completed status from the request
    const wasCompleted = todo.completed;
    todo.completed = req.body.completed;
    
    const updatedTodo = await todo.save();

    // Add points to user if the task is newly completed
    if (updatedTodo.completed && !wasCompleted) {
        const user = await User.findById(req.user.id);
        if (user) {
            user.totalPoints += updatedTodo.points || 0;
            await user.save();
        }
    }

    res.json(updatedTodo);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Delete a todo
// @route   DELETE /api/todos/:id
// @access  Private
const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ msg: 'Todo not found' });
    }

    // Make sure user owns the todo
    if (todo.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    await todo.deleteOne();

    res.json({ msg: 'Todo removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

export { getTodos, addTodo, updateTodo, deleteTodo };

