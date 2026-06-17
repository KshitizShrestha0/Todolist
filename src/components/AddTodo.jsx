import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo } from "../Todo/Todo.js";
import { useNavigate, useParams } from "react-router-dom";
import { Form, Formik } from "formik";
import { editTodo } from "../Todo/Todo.js";

const AddTodo = () => {
  const dispatch = useDispatch();
  const nav = useNavigate();
  const { id } = useParams();

  const isEditMode = Boolean(id);

  const todos = useSelector((state) => state.todo.posts);
  console.log(todos);

  const editData = todos.find((item) => item.id === id);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="w-full max-w-xl">
        <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-8">
          <h1 className="text-4xl font-bold text-center text-white mb-8">
            {isEditMode ? "✏️ Edit Task" : "📝 Add New Task"}
          </h1>
          <Formik
            enableReinitialize
            initialValues={{
              tasks: editData?.tasks || "",
            }}
            onSubmit={(values) => {
              if (!values.tasks.trim()) return;

              if (isEditMode) {
                dispatch(editTodo({ id, ...values, completed: false }));
              } else {
                dispatch(addTodo({ ...values, id: crypto.randomUUID() }));
              }
              nav("/Todos");
            }}
          >
            {({ handleChange, values }) => (
              <Form className="space-y-6">
                <div>
                  <label className="block mb-2 text-white font-medium">
                    Task Name
                  </label>

                  <input
                    type="text"
                    name="tasks"
                    value={values.tasks}
                    onChange={handleChange}
                    placeholder="Enter your task..."
                    className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-105 transition-all duration-300 shadow-lg"
                >
                  {isEditMode ? "Update Task" : "Add Task"}
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default AddTodo;
