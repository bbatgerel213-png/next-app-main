import React from 'react'

interface User {
    Id: number;
    name: string;
}

const UsersPage = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/users')
    const users: User[] = await res.json();
    return (
        <>
            <h1>Users</h1>
            <ul>
                {users.map(user => <li ley={user.id}> {user.name}</li>)}
            </ul>
        </>
    )
}

export default UsersPage
