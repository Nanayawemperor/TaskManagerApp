let tasks = [];

exports.getTasks = (req, res) => {
  res.json(tasks);
};

exports.createTask = (req, res) => {

  const newTask = {
    id: Date.now().toString(),
    title: req.body.title,
    completed: false
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
};

exports.updateTask = (req, res) => {

  const task = tasks.find(t => t.id === req.params.id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  task.completed = !task.completed;

  res.json(task);
};

exports.deleteTask = (req, res) => {

  tasks = tasks.filter(t => t.id !== req.params.id);

  res.json({ message: "Task deleted" });
};