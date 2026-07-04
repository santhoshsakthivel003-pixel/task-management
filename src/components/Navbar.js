import "../styles/Navbar.css";

function Navbar({user}) {

return (

<div className="top-navbar">


<div className="search-box">

🔍

<input 
placeholder="Search tasks..."
/>

</div>



<div className="nav-right">


<div className="notification">

🔔

<span>3</span>

</div>



<div className="profile">


<div className="profile-avatar">

{user?.name?.charAt(0)}

</div>


<div>

<h4>{user?.name}</h4>

<p>{user?.role}</p>

</div>


</div>


</div>


</div>

);

}

export default Navbar;