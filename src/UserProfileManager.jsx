import React, { useState } from 'react';
import UserProfile from './UserProfile';

// User Profile Manager Component
function UserProfileManager() {
    const [user, setUser] = useState({
        name: "John Doe",
        age: 32,
        email: "john.doe@example.com",
        role: "Developer",
        status: "Active"
    });
    
    const [newName, setNewName] = useState("");
    const [newAge, setNewAge] = useState("");
    const [newEmail, setNewEmail] = useState("");
    
    const updateUser = () => {
        setUser({
            ...user,
            name: newName || user.name,
            age: newAge ? parseInt(newAge) : user.age,
            email: newEmail || user.email
        });
        
        setNewName("");
        setNewAge("");
        setNewEmail("");
    };
    
    const changeRole = () => {
        const roles = ["Developer", "Designer", "Manager", "Admin", "Tester"];
        const randomRole = roles[Math.floor(Math.random() * roles.length)];
        setUser({
            ...user,
            role: randomRole
        });
    };
    
    const toggleStatus = () => {
        setUser({
            ...user,
            status: user.status === "Active" ? "Inactive" : "Active"
        });
    };
    
    return (
        <div>
            <UserProfile 
                name={user.name}
                age={user.age}
                email={user.email}
                role={user.role}
                status={user.status}
            />
            
            <div className="controls">
                <div>
                    <h3>Update User Info</h3>
                    <input 
                        type="text" 
                        value={newName} 
                        onChange={(e) => setNewName(e.target.value)}
                        placeholder="Enter new name"
                    />
                    <input 
                        type="number" 
                        value={newAge} 
                        onChange={(e) => setNewAge(e.target.value)}
                        placeholder="Enter new age"
                    />
                    <input 
                        type="email" 
                        value={newEmail} 
                        onChange={(e) => setNewEmail(e.target.value)}
                        placeholder="Enter new email"
                    />
                    <button onClick={updateUser}>Update User</button>
                </div>
                
                <div>
                    <h3>Other Actions</h3>
                    <button onClick={changeRole}>Change Role</button>
                    <button onClick={toggleStatus}>Toggle Status</button>
                </div>
            </div>
        </div>
    );
}

export default UserProfileManager;