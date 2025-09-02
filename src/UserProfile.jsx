import React from 'react';

// User Profile Component with Props
function UserProfile({ name, age, email, role, status }) {
    return (
        <div className="user-card">
            <h4>User Profile</h4>
            <p><strong>Name:</strong> {name}</p>
            <p><strong>Age:</strong> {age}</p>
            <p><strong>Email:</strong> {email}</p>
            <p><strong>Role:</strong> {role}</p>
            <p><strong>Status:</strong> 
                <span className={`status ${status === 'Active' ? 'active' : 'inactive'}`}>
                    {status}
                </span>
            </p>
        </div>
    );
}

export default UserProfile;