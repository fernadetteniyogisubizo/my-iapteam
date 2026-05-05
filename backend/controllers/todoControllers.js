import Todo from "../models/Todo.js";

/**
 * CREATE TODO
 */
export const createTodo = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { title, description } = req.body;
    const userId = req.user._id || req.user.id;

    const todo = await Todo.create({
      title,
      description,
      user: userId,
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    res.status(201).json({
      message: "Todo created successfully",
      todo,
    });
  } catch (err) {
    console.error("Create todo error:", err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * GET ALL TODOS (USER SPECIFIC)
 */
export const getTodos = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const userId = req.user._id || req.user.id;

    const todos = await Todo.find({ user: userId }).sort({ createdAt: -1 });

    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * GET SINGLE TODO
 */
export const getTodoById = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const userId = req.user._id || req.user.id;

    const todo = await Todo.findOne({
      _id: req.params.id,
      user: userId,
    });

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json(todo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * UPDATE TODO
 */
export const updateTodo = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const userId = req.user._id || req.user.id;

    const { title, description, completed } = req.body;

    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, user: userId },
      {
        ...(title && { title }),
        ...(description !== undefined && { description }),
        ...(completed !== undefined && { completed }),
        updatedAt: new Date(),
      },
      { new: true }
    );

    if (!todo) {
      return res
        .status(404)
        .json({ message: "Todo not found or unauthorized" });
    }

    res.json({
      message: "Todo updated successfully",
      todo,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * DELETE TODO
 */
export const deleteTodo = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const userId = req.user._id || req.user.id;

    const todo = await Todo.findOneAndDelete({
      _id: req.params.id,
      user: userId,
    });

    if (!todo) {
      return res
        .status(404)
        .json({ message: "Todo not found or unauthorized" });
    }

    res.json({
      message: "Todo deleted successfully",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * TOGGLE TODO
 */
export const toggleTodo = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const userId = req.user._id || req.user.id;

    const todo = await Todo.findOne({
      _id: req.params.id,
      user: userId,
    });

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    todo.completed = !todo.completed;
    todo.updatedAt = new Date();

    await todo.save();

    res.json({
      message: "Todo toggled successfully",
      todo,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};