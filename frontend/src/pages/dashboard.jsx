import { useState, useEffect } from "react"
import API from "../api"

function Dashboard() {

  const [tasks, setTasks] = useState([])

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState("medium")
  const [dueDate, setDueDate] = useState("")

  const fetchTasks = async () => {

    try {

      const token = localStorage.getItem("token")

      const response = await API.get(
        "/tasks",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setTasks(response.data)

    } catch (error) {

      console.log(error)
    }
  }

  const createTask = async () => {

    try {

      const token = localStorage.getItem("token")

      await API.post(
        "/tasks",
        {
          title,
          description,
          status: "pending",
          priority: priority,
          due_date: dueDate
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      alert("Task Created")

      fetchTasks()

      setTitle("")
      setDescription("")
      setPriority("medium")
      setDueDate("")

    } catch (error) {

      console.log(error)

      alert("Task Creation Failed")
    }
  }

  const deleteTask = async (taskId) => {

    try {

      const token = localStorage.getItem("token")

      await API.delete(
        `/tasks/${taskId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      alert("Task Deleted")

      fetchTasks()

    } catch (error) {

      console.log(error)

      alert("Delete Failed")
    }
  }

  useEffect(() => {

    fetchTasks()

  }, [])

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-3xl mx-auto">

        <h1 className="text-4xl font-bold mb-8 text-center">
          Task Dashboard
        </h1>

        <div className="bg-white p-6 rounded-xl shadow-md mb-8">

          <h2 className="text-2xl font-semibold mb-4">
            Create Task
          </h2>

          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border p-3 rounded mb-4"
          />

          <textarea
            placeholder="Task Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border p-3 rounded mb-4"
          />

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full border p-3 rounded mb-4"
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full border p-3 rounded mb-4"
          >
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>

          <button
            onClick={createTask}
            className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600"
          >
            Create Task
          </button>

        </div>

        <div>

          <h2 className="text-2xl font-semibold mb-4">
            Your Tasks
          </h2>

          {
            tasks.map((task) => (
              <div
                key={task.id}
                className="bg-white p-5 rounded-xl shadow-md mb-4"
              >

                <h3 className="text-xl font-bold mb-2">
                  {task.title}
                </h3>

                <p className="mb-2">
                  {task.description}
                </p>

                <p className="mb-1">
                  <strong>Status:</strong> {task.status}
                </p>

                <p className="mb-1">
                  <strong>Priority:</strong> {task.priority}
                </p>

                <p className="mb-4">
                  <strong>Due Date:</strong> {task.due_date}
                </p>

                <button
                  onClick={() => deleteTask(task.id)}
                  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                >
                  Delete
                </button>

              </div>
            ))
          }

        </div>

      </div>

    </div>
  )
}

export default Dashboard