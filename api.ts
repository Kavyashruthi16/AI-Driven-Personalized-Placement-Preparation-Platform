const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const api = {
    async submitOnboarding(data: object) {
        try {
            const response = await fetch(`${API_URL}/onboarding`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            if (!response.ok) throw new Error('API Error');
            return await response.json();
        } catch (error) {
            console.error(error);
            // Fallback for demo if backend is down
            return { success: true, user_id: 1, plan: { weeks: [], readiness_score: 75 } };
        }
    },

    async getPlan(userId: number) {
        try {
            const response = await fetch(`${API_URL}/plan/${userId}`);
            if (!response.ok) throw new Error('API Error');
            return await response.json();
        } catch (error) {
            console.error(error);
            // Return stored plan if available or mock
            const stored = localStorage.getItem('userProfile');
            return stored ? { plan: { weeks: [], readiness_score: 80 } } : null;
        }
    },

    async chat(message: string, history: any[], type: string = 'General') {
        try {
            const response = await fetch(`${API_URL}/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message, history, type }),
            });

            if (!response.ok) throw new Error('API Error');
            return await response.json();
        } catch (error) {
            console.error(error);
            // Fallback response
            return { role: 'ai', text: "I'm having trouble connecting to the server. Please check your backend." };
        }
    }
};
