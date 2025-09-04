
import { Link, Outlet } from 'react-router-dom'

const Courses = () => {
  return (
    <div>
      <h1>You're in the Course Page</h1>
      <div>
        <h2>Nested Pages</h2>
            <Link style={{padding:"8px"}} to="/courses/search">Search</Link>
            <Link to="/courses/list">List</Link>
      </div>
       {/*  Outlet => To support nested routes , it put in parent route */}
      <Outlet /> 
      
    </div>
  )
}

export default Courses
