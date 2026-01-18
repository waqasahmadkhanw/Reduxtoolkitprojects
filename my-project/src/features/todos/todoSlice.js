// Import createSlice from Redux Toolkit
// createSlice helps us write reducers + actions in one place
import { createSlice } from "@reduxjs/toolkit";

// Initial state of the todo slice
// This is the default data when the app starts
const initialState = {
    todos: []   // Array to store all todo objects
};

// Create a slice (name + state + reducers)
const todoSlice = createSlice({
    name: "todo",       // Name of this slice (used in Redux store)
    initialState,       // Attach the initial state
    reducers: {
        // ADD TODO
        add: (state, action) => {
            // state = current Redux state for this slice
            // action.payload = data sent from dispatch(add(data))

            console.log("Here is the state", state);
            console.log("Here is the action payload", action.payload);

            // Push new todo into the todos array
            state.todos.push(action.payload);
        },

        // REMOVE TODO
        remove: (state, action) => {
            // action.payload contains the id of the todo to remove

            console.log("here is the state value for remove", state);
            console.log("here is the action value for remove", action.payload);

            // Filter out the todo whose id matches the payload
            state.todos = state.todos.filter((t) => t.id !== action.payload);
        },

        // UPDATE TODO
        update: (state, action) => {
            // Destructure id and newtext from the payload
            // Example payload: { id: 2, newtext: "Updated text" }
            const { id, newtext } = action.payload;

            // Find the todo we want to update
            const todo = state.todos.find((to) => to.id === id);

            // If the todo exists, update its text
            if (todo) {
                todo.text = newtext;
            }
        }
    }
});

// Named exports of actions (used with dispatch)
export const { add, remove, update } = todoSlice.actions;

// Default export of reducer (used in store configuration)
export default todoSlice.reducer;
