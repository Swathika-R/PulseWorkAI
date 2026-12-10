/*import React, { useState } from "react";
import "./App.css";

import AddTask from "./TaskComponents/AddTask";
import TaskList from "./TaskComponents/TaskList";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // ADD TASK
  const addtask = (e) => {
    e.preventDefault();

    if (task.trim() === "") return;

    setTasks([...tasks, task]);
    setTask("");
  };

  // DELETE TASK
  const deletetask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  // EDIT TASK
  const updatetask = (index) => {
    setTask(tasks[index]);
    setEditIndex(index);
  };

  // UPDATE TASK
  const updateTask = (e) => {
    e.preventDefault();

    if (task.trim() === "") return;

    const updatedTasks = [...tasks];
    updatedTasks[editIndex] = task;

    setTasks(updatedTasks);
    setTask("");
    setEditIndex(null);
  };

  return (
    <div className="todo-container">
      <h1>Todo List</h1>

      {editIndex === null ? (
        <AddTask
          task={task}
          setTask={setTask}
          addtask={addtask}
        />
      ) : (
        <form onSubmit={updateTask}>
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button type="submit">Update</button>

          <button
            type="button"
            onClick={() => {
              setTask("");
              setEditIndex(null);
            }}
          >
            Cancel
          </button>
        </form>
      )}

      <TaskList
        tasks={tasks}
        updatetask={updatetask}
        deletetask={deletetask}
      />
    </div>
  );
}

export default App;*/

/*
import React from 'react';
import { userdataschema } from './ZodValidation';

function App() {
  const userData = {
    name: "thiya",
  age: 20,
    address: "coimbatore"
  };

  const validationResult = userdataschema.safeParse(userData);

  let inp = "";
  let message = "";

  if (!validationResult.success) {
    inp = validationResult.error.issues[0].path[0];
    message = validationResult.error.issues[0].message;

    console.log(validationResult);
    console.log(inp + ": " + message);
  }

  return (
    <div>
      <h1>Welcome to the React App</h1>

      <h1>
        {!validationResult.success
          ? "Validation failed"
          : "Validation passed"}
      </h1>

      {!validationResult.success && (
        <div>
          <h2>Error Details</h2>
          <p>Input: {inp}</p>
          <p>Message: {message}</p>
        </div>
      )}
    </div>
  );
}

export default App*/


/*
import React from 'react'
import { useForm } from 'react-hook-form'

function App() {

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const submit = (data) => {
    console.log(data);
  }

  console.log(errors);

  return (
    <div>
      <form onSubmit={handleSubmit(submit)}>

        <input
          placeholder="enter name"
          {...register('username', {
            required: 'this field required',
            minLength: {
              value: 4,
              message: 'must be at least 4 letters'
            }
          })}
        />

        <h1>{errors.username?errors.username.message:''}</h1>

        <input type="submit" />

      </form>
    </div>
  )
}

export default App*/ 

/*
import React from 'react'
import { useForm } from 'react-hook-form'

function App() {

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const submit = (data) => {
    console.log(data);
  }

  return (
    <div>
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit(submit)}>

        //Username 
        <input
          placeholder="Enter username"
          {...register('username', {
            required: 'Username is required',
            minLength: {
              value: 4,
              message: 'Minimum 4 characters required'
            },
            maxLength: {
              value: 15,
              message: 'Maximum 15 characters allowed'
            }
          })}
        />
        <p>{errors.username?.message}</p>

       //Email 
        <input
          placeholder="Enter email"
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: 'Enter valid email'
            }
          })}
        />
        <p>{errors.email?.message}</p>

        //Password
        <input
          type="password"
          placeholder="Enter password"
          {...register('password', {
            required: 'Password is required',
            minLength: {
              value: 8,
              message: 'Password must be at least 8 characters'
            }
          })}
        />
        <p>{errors.password?.message}</p>

        // Age 
        <input
          type="number"
          placeholder="Enter age"
          {...register('age', {
            required: 'Age is required',
            min: {
              value: 18,
              message: 'Minimum age is 18'
            },
            max: {
              value: 60,
              message: 'Maximum age is 60'
            },
            valueAsNumber: true
          })}
        />
        <p>{errors.age?.message}</p>

        <button type="submit">Register</button>

      </form>
    </div>
  )
}

export default App


import React from 'react';
import axios from 'axios';
import { useEffect, useState } from 'react';
function App() {
  
  const[apidata,setApiData] = useState([]);

  let api="https://jsonplaceholder.typicode.com/users";
  useEffect(()=>{
    getusers()
    console.log("api data",apidata)
  },[])

  const d=()=>{
    let d= axios.delete('https://jsonplaceholder.typicode.com/users')
    console.log(d)
    console.log(apidata)
  }

  const getusers=async()=>{
    
    let data = await axios.get(api)
    setApiData(data.data)
  }
  return(
    <div>
      {apidata && apidata.map((user)=>(
        <h1>{user.name}</h1>
      ))}
      <button onClick={d}>DELETE</button>
    </div>
  )
}

export default App; 

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const API = 'http://localhost:5000/users';

  const [formData, setFormData] = useState({
    name: '',
    age: '',
    course: ''
  });

  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState('');

  // Get users from MongoDB
  const getUsers = async () => {
    try {
      const response = await axios.get(API);
      setUsers(response.data);
    } catch (error) {
      setMessage('Unable to load users');
      console.log(error);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  // Add user to MongoDB
  const submit = async (e) => {
    e.preventDefault();

    try {
      const userData = {
        name: formData.name,
        age: Number(formData.age),
        courses: [formData.course]
      };

      await axios.post(API, userData);

      setMessage('User added successfully!');

      setFormData({
        name: '',
        age: '',
        course: ''
      });

      getUsers();

    } catch (error) {
      setMessage(
        error.response?.data?.error || 'Unable to add user'
      );
      console.log(error);
    }
  };

  return (
    <div className="container">
      <h1>User Management</h1>
      <p className="subtitle">Add and view student details</p>

      <div className="form-card">
        <h2>Add New User</h2>

        <form onSubmit={submit}>
          <input
            type="text"
            placeholder="Enter your name"
            value={formData.name}
            required
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value
              })
            }
          />

          <input
            type="number"
            placeholder="Enter your age"
            value={formData.age}
            min="10"
            required
            onChange={(e) =>
              setFormData({
                ...formData,
                age: e.target.value
              })
            }
          />

          <input
            type="text"
            placeholder="Enter your course"
            value={formData.course}
            required
            onChange={(e) =>
              setFormData({
                ...formData,
                course: e.target.value
              })
            }
          />

          <button type="submit">Add User</button>
        </form>

        {message && <p className="message">{message}</p>}
      </div>

      <div className="users-card">
        <h2>Registered Users</h2>

        {users.length === 0 ? (
          <p>No users found</p>
        ) : (
          users.map((user) => (
            <div className="user-item" key={user._id}>
              <h3>{user.name}</h3>
              <p>Age: {user.age}</p>
              <p>Courses: {user.courses?.join(', ')}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App; */

/*
import { useState } from 'react'
import axios from 'axios'

function App() {

    const [file, setFile] = useState(null)
    const [uploadedImage, setUploadedImage] = useState('')

    const uploadFile = async (e) => {
        e.preventDefault()

        if (!file) {
            alert("Please select a file")
            return
        }

        const formData = new FormData()
        formData.append('image', file)

        try {
            const result = await axios.post(
                'http://localhost:5000/upload',
                formData
            )

            alert('File uploaded successfully!')

            setUploadedImage(
                `http://localhost:5000/upload/${result.data.file.filename}`
            )

        } catch (error) {
            console.log(error)
            alert('Upload failed')
        }
    }

    return (
        <div style={{ padding: '30px' }}>
            <h1>File Upload</h1>

            <form onSubmit={uploadFile}>
                <input
                    type="file"
                    onChange={(e) => setFile(e.target.files[0])}
                />

                <br /><br />

                <button type="submit">
                    Upload File
                </button>
            </form>

            {uploadedImage && (
                <div>
                    <h2>Uploaded File</h2>

                    <img
                        src={uploadedImage}
                        alt="Uploaded"
                        width="300"
                    />
                </div>
            )}
        </div>
    )
}

export default App


import Login from './Login'

function App() {

    return (
        <div>
            <Login />
        </div>
    )
}

export default App



import { useState, useEffect, useRef } from "react";
import { io } from "socket.io-client";

function App() {
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);

    const socketRef = useRef(null);

    // Establish connection
    useEffect(() => {
        console.log("First");

        const socket = io("http://localhost:5000");

        socketRef.current = socket;

        socket.on("connect", () => {
            console.log("User connected", socket.id);
        });

        // Receive messages from server
        socket.on("chat-message", (data) => {
            console.log("Message received", data);

            setMessages((prev) => [...prev, data]);
        });

        // When browser disconnects
        socket.on("disconnect", () => {
            console.log("User disconnected", socket.id);
        });

        return () => {
            socket.disconnect();
        };
    }, []);

    // Send message
    const sendMessage = () => {
        if (message.trim()) {
            socketRef.current.emit("chat-message", message);
            setMessage("");
        }
    };

    return (
        <div>
            <h1>Socket Chat</h1>

            <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Enter message"
            />

            <button onClick={sendMessage}>
                Send
            </button>

            <h2>Messages</h2>

            {messages.map((data, index) => (
                <div key={index}>
                    <p>{data.sender}: {data.message}</p>
                    <small>{data.time}</small>
                </div>
            ))}
        </div>
    );
}

export default App;




import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

function App() {
    const socketRef = useRef(null);

    const [userId, setUserId] = useState("");
    const [receiver, setReceiver] = useState("");
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const [joined, setJoined] = useState(false);

    // Connect to server
    useEffect(() => {
        const socket = io("http://localhost:5000");

        socketRef.current = socket;

        socket.on("connect", () => {
            console.log("Connected to server:", socket.id);
        });

        // Receive private messages
        socket.on("private-message", (data) => {
            setMessages((prev) => [...prev, data]);
        });

        // Receive offline notification
        socket.on("user-offline", (user) => {
            alert(user + " is offline");
        });

        return () => {
            socket.disconnect();
        };
    }, []);

    // Register user
    const joinChat = (e) => {
        e.preventDefault();

        if (!userId.trim()) return;

        socketRef.current.emit("register", userId);
        setJoined(true);
    };

    // Send message
    const handleSend = (e) => {
        e.preventDefault();

        if (!message.trim() || !receiver.trim()) return;

        socketRef.current.emit("private-message", {
            from: userId,
            to: receiver,
            message: message
        });

        setMessage("");
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Private Chat Application</h2>

            {!joined ? (
                <form onSubmit={joinChat}>
                    <input
                        placeholder="Enter your user ID"
                        value={userId}
                        onChange={(e) =>
                            setUserId(e.target.value)
                        }
                    />

                    <button type="submit">
                        Join Chat
                    </button>
                </form>
            ) : (
                <div>
                    <h3>Welcome {userId}</h3>

                    <form onSubmit={handleSend}>
                        <input
                            placeholder="Enter receiver ID"
                            value={receiver}
                            onChange={(e) =>
                                setReceiver(e.target.value)
                            }
                        />

                        <input
                            placeholder="Type your message"
                            value={message}
                            onChange={(e) =>
                                setMessage(e.target.value)
                            }
                        />

                        <button type="submit">
                            Send Message
                        </button>
                    </form>

                    <h3>Messages</h3>

                    {messages.map((item, index) => (
                        <div key={index}>
                            <p>
                                <b>{item.from}</b>
                                {" : "}
                                {item.message}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default App;*/


import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Chat from "./Chat.jsx";
import User from "./Pages/User.jsx";

function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/">Private Chat</Link>
                {" | "}
                <Link to="/users">User Management</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Chat />} />
                <Route path="/users" element={<User />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
