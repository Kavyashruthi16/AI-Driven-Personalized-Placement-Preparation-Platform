import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Save, User } from 'lucide-react';
import './Settings.css';

const Settings = () => {
    const { user } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        dream_role: '',
        skills: '',
        target_companies: ''
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (user?.id) {
            fetchProfile(user.id);
        }
    }, [user]);

    const fetchProfile = async (userId: number) => {
        try {
            const res = await fetch(`http://localhost:5000/api/dashboard/${userId}`);
            const data = await res.json();
            if (data.user) {
                setFormData({
                    name: data.user.name || '',
                    dream_role: data.user.dream_role || '',
                    skills: data.user.skills || '',
                    target_companies: data.user.target_companies || '' // assuming this field exists in response, might need to update dashboard endpoint to return it
                });
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            const res = await fetch('http://localhost:5000/api/profile/update', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    user_id: user?.id,
                    ...formData
                })
            });

            if (res.ok) {
                setMessage('Profile updated successfully!');
            } else {
                setMessage('Failed to update profile.');
            }
        } catch (err) {
            console.error(err);
            setMessage('An error occurred.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="settings-container">
            <h1><User size={32} style={{ marginBottom: '-4px' }} /> Account Settings</h1>

            <form onSubmit={handleSubmit} className="settings-form">
                <div className="form-group">
                    <label>Full Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Dream Role</label>
                    <input
                        type="text"
                        name="dream_role"
                        value={formData.dream_role}
                        onChange={handleChange}
                        placeholder="e.g. Software Engineer"
                    />
                </div>

                <div className="form-group">
                    <label>Skills (comma separated)</label>
                    <textarea
                        name="skills"
                        value={formData.skills}
                        onChange={handleChange}
                        placeholder="e.g. Python, React, SQL"
                        rows={3}
                    />
                </div>

                <div className="form-group">
                    <label>Target Companies</label>
                    <input
                        type="text"
                        name="target_companies"
                        value={formData.target_companies}
                        onChange={handleChange}
                        placeholder="e.g. Google, Amazon, Microsoft"
                    />
                </div>

                <button type="submit" className="btn btn-primary" disabled={loading}>
                    <Save size={18} /> {loading ? 'Saving...' : 'Save Changes'}
                </button>

                {message && <p className={`message ${message.includes('Failed') ? 'error' : 'success'}`}>{message}</p>}
            </form>
        </div>
    );
};

export default Settings;
