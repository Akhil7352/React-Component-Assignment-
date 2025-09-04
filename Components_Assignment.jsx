//Q1. Create a new React class component called UserProfile. This component should receive two props, username (a string) and email (a string), and display them in a meaningful way within a JSX template.


function UserProfile({username, email}) {
    
    return(
        <>
        <div>
            <h1>User Profile</h1>
            <p>Username: {username}</p>
            <p>Email: {email}</p>
        </div>
        </>
    )
}

export default UserProfile;

// -----------------------------------------------------------------------------------------

// Q2. Create a class-based component called Counter with an initial state value of count set to 0. Display the
// count value in the component. Implement two buttons, one to increment and one to decrement the count
// value when clicked.

import { Component } from "react";

class Counter1 extends Component {
    constructor(props){
        super(props);

        this.state = {
            count : 0,
        };
    } 

    increment = () => {
        this.setState({ count: this.state.count + 1 });
    }

    render() {
        return (
            <div>
                <h1>Counter: {this.state.count}</h1>
                <button onClick={this.increment}>Increment</button>
                <button onClick={() => this.setState({count: this.state.count - 1})}>Decrement</button>
            </div>
        )
    }
}

export default Counter1;

// -----------------------------------------------------------------------------------------

// Q3. Build a class-based component called ToggleButton. Initially, the component should display a button
// with the text "OFF." When the button is clicked, it should toggle between "ON" and "OFF" each time it's clicked.

import React, {Component} from "react";

class ToggleButton extends Component {

    constructor(props) {
        super(props)
    }

    state = {
        isOn: false,
    }
  

    render() {
        return (
            <div>
                <button onClick={() => this.setState({isOn: !this.state.isOn})}>
                    {this.state.isOn ? "ON" : "OFF"}
                </button>
            </div>
        )
    }
}

export default ToggleButton;

// -----------------------------------------------------------------------------------------

// Task 4: -Create a class-based component Todolist that manages a list of tasks. Implement an input field for adding new tasks, a button to add a task to the list, and a list displaying all tasks. Use state to manage the list of tasks and update it when a new task is added.


import React, { Component } from "react";

class TodoList extends Component {
  constructor(props) {
    super(props);

    this.state = {
      tasks: [], // This is List of tasks
      newTask: "", // This is Input value
    };
  }

  //This will handle input change
  handleChange = (e) => {
    this.setState({ newTask: e.target.value });
  };

  //This will add task to the list
  addTask = () => {
    const { newTask, tasks } = this.state;
    if (newTask.trim() !== "") {
      this.setState({
        tasks: [...tasks, newTask], // This will add new task to array
        newTask: "", // This will clear input field
      });
    }
  };

  //This will remove task by index
  removeTask = (indexToRemove) => {
    this.setState((prevState) => ({
      tasks: prevState.tasks.filter((_, index) => {
        return index !== indexToRemove;
      })
    }));
  };
  render() {
    return (
      <div>
        <h2>Todo List</h2>

        <input type="text" placeholder="Enter a task"
        value={this.state.newTask}
        onChange={this.handleChange}
        />
        <button onClick={this.addTask}>Add Task</button>

        <ul>
          { this.state.tasks.map((task, index) => (
            <li key={index}>
                {task}{" "}
              <button onClick={() => this.removeTask(index)}>Remove</button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default TodoList;

// -----------------------------------------------------------------------------------------

// Q5. Develop a class-based component called LoginForm with input fields for "username" and "password."
// Implement a form submission handler that logs the entered values to the console when the form is
// submitted.

import React, { Component } from "react";

class LoginForm extends Component {
    constructor() {
        super();

        this.state = {
            username: "",
            password: "",

        }

    }

    handleSubmitForm = (e) => {
        e.preventDefault();
        console.log(`
            username: ${this.state.username},
            password: ${this.state.password}
            `);
    };

    render() {
        return (
            <div>
                <form onSubmit={this.handleSubmitForm}>
                    <label>
                        Username:
                        <input type="text" 
                        value={this.state.username} 
                        onChange={(e) => this.setState({username: e.target.value})}
                        />
                    </label>
                    <br />
                    <label>
                        Password:
                        <input type="password" 
                        value={this.state.password}
                        onChange={(e) => this.setState({password: e.target.value})}
                        />
                    </label>
                    <br />
                    <button type="submit">Login</button>
                </form>
            </div>
        );
    }
}

export default LoginForm;

// ---------------------------------------END----------------------------------------------


