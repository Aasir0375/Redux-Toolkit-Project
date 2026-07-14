# Section 7: Redux Toolkit Project

## Overview

In this project, we built a React application using **Redux Toolkit** and **Redux Thunk** for global state management and handling asynchronous API requests.

The goal of this project was to understand how Redux Toolkit simplifies Redux development, how to manage application-wide state, and how to structure a scalable React application.

---

# Technologies Used

- **React** - Frontend library for building the user interface
- **Create React App** - Used to initialize the React project
- **Redux Toolkit** - Used for global state management
- **Redux Thunk** - Used for handling asynchronous operations
- **Axios** - Used for making API requests
- **React Router** - Used for creating and managing application routes
- **CSS Modules** - Used for component-level styling

---

# Project Setup

The application was created using Create React App.

After creating the project, we installed the required dependencies:

- Axios for fetching external data
- React Router for page navigation
- Redux Toolkit for managing global application state

The project was then organized into a structured folder and file system to improve scalability and maintainability.

Example structure:

```
src
│
├── app
│   └── store.jsx
│
├── components
│
├── features
│   ├── authSlice.jsx
│   └── newsSlice.jsx
│
├── pages
│
├── router
│   ├── AppRouter.jsx
│   └── PrivateRouter.jsx
│
├── styles
│   └── *.module.css
│
└── App.js
```

---

# Redux Store Setup

A Redux store was created to manage global application data.

Using Redux Toolkit's `configureStore()`, multiple reducers were combined and added to the store.

Example:

```javascript
configureStore({
    reducer: {
        auth: authReducer,
        news: newsReducer
    }
})
```

To make the Redux store available throughout the application, the `Provider` component was added in `App.js`.

```javascript
<Provider store={store}>
    <App />
</Provider>
```

This allowed all components to access and update global state.

---

# Routing Structure

The application routing system was created using **React Router**.

An `AppRouter.jsx` file was created to manage application routes and page rendering.

The router controls which pages are accessible based on specific conditions.

---

# Private Routes

A `PrivateRouter.jsx` component was created to protect restricted pages.

The logic checks whether user information exists in the Redux store.

### User Authentication Flow:

```
User Login
     |
     |
Check User Data
     |
     ├── User Exists
     |       |
     |       └── Redirect to News Page
     |
     └── User Not Found
             |
             └── Redirect to Login Page
```

Since the project does not use a real backend, all Redux state data is removed after refreshing the page.

---

# Authentication Management (authSlice)

The authentication process was managed inside:

```
features/authSlice.jsx
```

This slice controls user-related data.

It contains two main actions:

### 1. Add User Information

Used after successful login.

Example:

```javascript
setUser(userData)
```

### 2. Remove User Information

Used during logout.

Example:

```javascript
removeUser()
```

---

# News Management (newsSlice)

The news functionality was managed inside:

```
features/newsSlice.jsx
```

This slice contains three main sections.

---

## 1. Initial State

Defines the default values of the news state.

Example:

```javascript
initialState = {
    newsList: [],
    loading: false,
    error: null
}
```

---

## 2. createAsyncThunk

Redux Toolkit's `createAsyncThunk` was used to handle asynchronous API requests.

The `getNews` function manages fetching news data.

```javascript
createAsyncThunk(
    "news/getNews",
    async () => {
        // API request
    }
)
```

It accepts two parameters:

1. **Action name**
   - Defines the slice name and action name.

2. **Async function**
   - The function responsible for fetching data.

---

## 3. Slice Configuration

The slice manages:

- API request states
- Updating news data
- Handling errors
- Clearing stored news

---

# API Request Handling

To keep the code clean, the actual API request logic was separated into a reusable function:

```
fetchNews()
```

This function:

- Sends the API request
- Retrieves news data
- Uses the API key stored inside the `.env` file

Example:

```
.env

REACT_APP_API_KEY=your_api_key
```

Separating API logic from components makes the application easier to maintain.

---

# Using Redux Data in Components

Inside the `News` component, Redux state was accessed using:

## useSelector()

Used to retrieve data from the Redux store.

Example:

```javascript
const news = useSelector(
    state => state.news.newsList
)
```

---

## useDispatch()

Used to send actions to Redux.

Example:

```javascript
dispatch(getNews())
```

---

## useEffect()

Used to trigger the API request when the component loads.

Example:

```javascript
useEffect(() => {
    dispatch(getNews())
}, [])
```

---

# Clearing State

When leaving the News page, the stored news data is removed using:

```javascript
clearNewsList()
```

This prevents outdated data from remaining in the application state.

---

# Component and Style Organization

The JSX structure was improved to handle different application states:

- Loading state
- Error state
- News list rendering

The project uses separate folders for:

- Components
- Features
- Pages
- Router
- Styles

This makes the application easier to understand and maintain.

---

# CSS Modules

Styling was handled using CSS Modules.

Example:

```
News.module.css
```

Instead of global class names, CSS Modules generate locally scoped class names.

Benefits:

- Prevents class name conflicts
- Avoids unexpected styling issues
- Keeps styles organized per component

Example:

```javascript
import styles from "./News.module.css";

<div className={styles.container}>
</div>
```

---

# Key Learnings

Through this project, we learned:

✅ How to configure Redux Toolkit  
✅ How to create and use slices  
✅ How to manage global state  
✅ How to handle asynchronous API calls with Redux Thunk  
✅ How to create protected routes using React Router  
✅ How to organize a scalable React project structure  
✅ How to manage API data efficiently  
✅ How to use CSS Modules for cleaner styling  

---

# Conclusion

This project demonstrates how **Redux Toolkit, Redux Thunk, React Router, and component-based architecture** work together to create a scalable and maintainable React application.

By separating state management, routing, API handling, and styling into dedicated sections, the application becomes easier to manage and extend.
