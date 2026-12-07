import {useState} from "react";
import {useNavigate} from "react-router-dom";

const AUTH_URL = import.meta.env.VITE_AUTH_URL

export default function RegisterPage()
{
    const [userName, setUserName] = useState('')
    const [password, setPassword] = useState('')
    const [error,    setError]    = useState(null)
    const navigate = useNavigate()

    async function handleSubmit(e) {
        e.preventDefault()
        const res  = await fetch(`${AUTH_URL}/register`, {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify({ userName, password })
        })
        const data = await res.json()
        if (!res.ok) {
            setError(data.error || 'Registration failed')
            return
        }
        navigate('/login')
    }

    return (
        <div className="container mt-5" style={{ maxWidth: 400 }}>
            <h2>Register</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Username</label>
                    <input className="form-control" value={userName}
                           onChange={e => setUserName(e.target.value)} />
                </div>
                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input type="password" className="form-control" value={password}
                           onChange={e => setPassword(e.target.value)} />
                </div>
                <button type="submit" className="btn btn-primary w-100">
                    Register
                </button>
            </form>
        </div>
    )
}