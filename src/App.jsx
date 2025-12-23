import React from 'react'
import { jsxs } from 'react/jsx-runtime'

function App() {
  localStorage.setItem("Hello", "World")
  
  const users = {
    name: 'Esleshwar',
    age: 23,
    brnach: 'cse'

  }

  localStorage.setItem("users", JSON.stringify(users))

  const storedUsers = JSON.parse(localStorage.getItem('users'))
  console.log(storedUsers);

  localStorage.clear()
  
  return (
    <div>
      <h1>LocalStorge Using </h1>
      <h3>JSON.stringfy using for convet the API string formate</h3>
      <h3>To get the items using JSON.parse</h3>
      <p>This method use to set the items in local storge = localStorage.setItem("users", JSON.stringify(users))</p>
      <p>This method use to get the object items = const storedUsers = JSON.parse(localStorage.getItem('users'))
        console.log(storedUsers);
      </p>
    </div>
  )
}

export default App
