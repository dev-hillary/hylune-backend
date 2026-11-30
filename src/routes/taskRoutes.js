import { Router } from "express";
import { supabase } from "../config/supabase.js";

const router = Router();

router.get("/", async (req, res) => {
  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  const tasks = data.map((task) => ({
    ...task,
    dueDate: task.due_date
  }));

  res.status(200).json(tasks);
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;

  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  if (!data) {
    return res.status(404).json({
      error: "Tarefa não encontrada."
    });
  }

  res.status(200).json({
    ...data,
    dueDate: data.due_date
  });
});

router.post("/", async (req, res) => {
  const { title, description, category, priority, dueDate, due_date } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({
      error: "O título da tarefa é obrigatório."
    });
  }

  const newTask = {
    title: title.trim(),
    description: description || "",
    category: category || "Pessoal",
    priority: priority || "Média",
    due_date: dueDate || due_date || null,
    completed: false,
    favorite: false
  };

  const { data, error } = await supabase
    .from("tasks")
    .insert([newTask])
    .select()
    .single();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.status(201).json({
    ...data,
    dueDate: data.due_date
  });
});

router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { title, description, category, priority, dueDate, due_date, completed, favorite } = req.body;

  const updates = {
    updated_at: new Date().toISOString()
  };

  if (title !== undefined) updates.title = title.trim();
  if (description !== undefined) updates.description = description;
  if (category !== undefined) updates.category = category;
  if (priority !== undefined) updates.priority = priority;
  if (dueDate !== undefined || due_date !== undefined) {
    updates.due_date = dueDate || due_date || null;
  }
  if (completed !== undefined) updates.completed = completed;
  if (favorite !== undefined) updates.favorite = favorite;

  const { data, error } = await supabase
    .from("tasks")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.status(200).json({
    ...data,
    dueDate: data.due_date
  });
});

router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  const { data, error } = await supabase
    .from("tasks")
    .delete()
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.status(200).json({
    message: "Tarefa excluída com sucesso.",
    task: data
  });
});

export default router;
