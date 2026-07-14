# 📰 Oak News - Redux Toolkit & Thunk Project

## Project Overview

Oak News is a React-based news application built to demonstrate the use of **Redux Toolkit**, **Redux Thunk**, **React Router**, and **Axios** for managing global state, handling asynchronous API calls, and creating protected routes.

The application allows users to log in, access the latest news articles fetched from an external API, and securely navigate between pages using protected routing.

---

# 🚀 Technologies Used

- **React** - Frontend library for building the user interface
- **Redux Toolkit** - Global state management solution
- **Redux Thunk / createAsyncThunk** - Handling asynchronous operations
- **Axios** - Making HTTP requests to fetch news data
- **React Router DOM** - Managing application routes
- **CSS Modules** - Component-level styling
- **News API** - External API used for fetching latest news

---

# 📂 Project Structure

```
src
│
├── apiCall
│   └── app.js
│
├── app
│   └── store.js
│
├── components
│   ├── Card.jsx
│   └── Navbar.jsx
│
├── features
│   ├── authSlice.jsx
│   └── newsSlice.jsx
│
├── pages
│   ├── Login.jsx
│   └── News.jsx
│
├── router
│   ├── AppRouter.jsx
│   └── PrivateRouter.jsx
│
├── styles
│   ├── Card.module.css
│   ├── Navbar.module.css
│   ├── Login.module.css
│   └── News.module.css
│
├── App.js
└── index.js
```

---

# ⚙️ Redux Store Configuration

The Redux store was created inside:

```
app/store.js
```

Redux Toolkit's `configureStore()` was used to create the global store.

Two reducers were added:

- `authReducer` → manages user authentication state
- `newsReducer` → manages news data state

Example:

```javascript
const store = configureStore({
  reducer: {
    auth: authReducer,
    news: newsReducer,
  },
});
```

The store was then provided to the entire application using Redux's `Provider` component inside `App.js`.

```javascript
<Provider store={store}>
    <AppRouter />
</Provider>
```

This allows every component to access and update global state.

---

# 🔐 Authentication Management

Authentication logic is handled inside:

```
features/authSlice.jsx
```

The authentication slice stores user information globally.

Initial state:

```javascript
const initialState = {
  user: null,
};
```

Two actions were created:

## setUser()

Stores user information after login.

```javascript
setUser({
    email,
    password
})
```

## clearUser()

Removes user information during logout.

```javascript
clearUser()
```

---

# 📝 Login Page

The login page is located at:

```
pages/Login.jsx
```

The login process:

1. User enters email and password.
2. Form submission triggers `handleSubmit()`.
3. User information is dispatched to Redux using `setUser`.
4. User is redirected to the News page.

Example:

```javascript
dispatch(
    setUser({
        email,
        password,
    })
);
```

> Note: This project does not use a real authentication backend, so user information is stored only in Redux memory and disappears after refreshing the page.

---

# 🛡️ Protected Routes

Protected routing is implemented using:

```
router/PrivateRouter.jsx
```

The component checks if a user exists in Redux state.

Logic:

```javascript
return user 
    ? <Outlet /> 
    : <Navigate to="/login" />;
```

### Route Flow

```
Application Start
        |
        |
Check User State
        |
   ----------------
   |              |
 User Exists   No User
   |              |
 News Page    Login Page
```

---

# 🌐 Fetching News Data

The API request logic is separated into:

```
apiCall/app.js
```

Axios is used to fetch news articles from News API.

Example:

```javascript
export const fetchNews = async () => {
    const API_KEY = process.env.REACT_APP_API_KEY;

    const url =
    `https://newsapi.org/v2/top-headlines?country=us&apiKey=${API_KEY}`;

    const {data} = await axios(url);

    return data.articles;
};
```

The API key is stored safely inside the `.env` file.

Example:

```
REACT_APP_API_KEY=your_api_key
```

---

# 📰 News Slice (Redux Toolkit)

News state management is handled inside:

```
features/newsSlice.jsx
```

The initial state:

```javascript
const initialState = {
  newsList: [],
  loading: false,
  error: false,
};
```

---

## createAsyncThunk

Redux Toolkit's `createAsyncThunk()` was used for asynchronous API calls.

The `getNews` action handles fetching news data.

```javascript
export const getNews = createAsyncThunk(
    "news/getNews",
    async () => {
        return await fetchNews();
    }
);
```

It receives two parameters:

1. Action name

```
news/getNews
```

2. Async function

```
fetchNews()
```

---

# Handling API States

The news slice manages three API states:

## 1. Pending

When the request starts:

```javascript
state.loading = true;
```

---

## 2. Fulfilled

When data is successfully received:

```javascript
state.newsList = payload;
state.loading = false;
```

---

## 3. Rejected

When an error occurs:

```javascript
state.error = action.error.message;
```

---

# 📰 News Page

The main news page is:

```
pages/News.jsx
```

Redux data is accessed using:

## useSelector()

Retrieves news state:

```javascript
const {
    newsList,
    loading,
    error
} = useSelector(
    state => state.news
);
```

---

## useDispatch()

Used to dispatch Redux actions:

```javascript
dispatch(getNews());
```

---

## useEffect()

When the component loads:

```javascript
useEffect(() => {
    dispatch(getNews());
}, []);
```

The news list is automatically fetched.

When leaving the page:

```javascript
dispatch(clearNewsList());
```

removes stored news data from Redux.

---

# 📰 News Card Component

Each article is displayed using:

```
components/Card.jsx
```

The component receives article information:

```javascript
<Card {...item}/>
```

It displays:

- Article image
- Title
- Description
- Link to original article

A fallback image is provided if the article does not contain an image.

---

# 🧭 Routing Setup

Routing is handled inside:

```
router/AppRouter.jsx
```

Routes:

| Path | Component | Access |
|---|---|---|
| `/` | News | Private |
| `/login` | Login | Public |

React Router's:

- `BrowserRouter`
- `Routes`
- `Route`

are used to control navigation.

---

# 🧭 Navbar Component

The navigation bar is located at:

```
components/Navbar.jsx
```

Features:

- Displays application logo
- Shows logged-in user's email
- Provides login/logout functionality

Logout process:

1. Dispatch `clearUser()`
2. Remove user from Redux state
3. Redirect user to login page

---

# 🎨 Styling Approach

The project uses:

```
CSS Modules
```

Example:

```
News.module.css
Card.module.css
Navbar.module.css
```

CSS Modules provide locally scoped class names.

Benefits:

- Prevents class name conflicts
- Keeps component styles isolated
- Improves maintainability

Example:

```javascript
import styles from "./News.module.css";

<div className={styles.newsWrapper}>
```

---

# 📚 Key Learnings

Through this project, we learned:

✅ Creating a Redux Toolkit store  
✅ Using reducers and slices  
✅ Managing authentication state globally  
✅ Handling API requests with createAsyncThunk  
✅ Managing loading and error states  
✅ Using React Router for navigation  
✅ Creating protected routes  
✅ Organizing React applications with scalable folder structures  
✅ Using CSS Modules for clean styling  

---

# Conclusion

Oak News demonstrates how Redux Toolkit can simplify state management in React applications.

By combining:

- Redux Toolkit
- createAsyncThunk
- React Router
- Axios
- Component-based architecture

we created a structured application that efficiently manages global state, API data, and user navigation.
