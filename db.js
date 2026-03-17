// Supabase Configuration - REPLACE WITH YOUR PROJECT DETAILS
const SUNAPASE_URL = 'https://cnjwhidpbxjykmpnvalu.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNuandoaWRwYnhqeWttcG52YWx1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM3MTcyMTksImV4cCI6MjA4OTI5MzIxOX0.EmqIAX_p41B3QN5s11iyvhDT9_g-O_fbRGxhr3HJork';

// Initialize Supabase Client (handling async SDK load)
let supabase;
const initSupabase = () => {
    if (typeof window.supabase !== 'undefined' && SUPABASE_URL !== 'YOUR_SUPABASE_URL') {
        supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    }
};

// Update references to use SUPABASE_URL
if (typeof SUPABASE_URL === 'undefined' && typeof SUNAPASE_URL !== 'undefined') {
    window.SUPABASE_URL = SUNAPASE_URL;
}

// Try immediate init, otherwise wait for load
if (typeof window.supabase !== 'undefined') initSupabase();
else window.addEventListener('load', initSupabase);

const db = {
    async getRequests() {
        if (!supabase) return JSON.parse(localStorage.getItem('ttiq_requests') || '[]');

        const { data, error } = await supabase
            .from('requests')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching requests:', error);
            return [];
        }
        return data;
    },

    async saveRequest(request) {
        if (!supabase) {
            const requests = JSON.parse(localStorage.getItem('ttiq_requests') || '[]');
            requests.push(request);
            localStorage.setItem('ttiq_requests', JSON.stringify(requests));
            return;
        }

        const { error } = await supabase
            .from('requests')
            .insert([{
                teacher_name: request.teacher,
                teacher_position: sessionStorage.getItem('teacherPosition'),
                batch_id: request.batchId,
                batch_name: request.batchName,
                subjects: request.subjects,
                status: 'pending'
            }]);

        if (error) console.error('Error saving request:', error);
    },

    async updateRequestStatus(id, status) {
        if (!supabase) {
            const requests = JSON.parse(localStorage.getItem('ttiq_requests') || '[]');
            const idx = requests.findIndex(r => r.id == id);
            if (idx > -1) {
                requests[idx].status = status;
                localStorage.setItem('ttiq_requests', JSON.stringify(requests));
            }
            return;
        }

        const { error } = await supabase
            .from('requests')
            .update({ status })
            .eq('id', id);

        if (error) console.error('Error updating status:', error);
    },

    async signUp(emp_id, password, designation, role) {
        if (!supabase) return { error: 'Supabase not configured' };
        
        const { data, error } = await supabase
            .from('users')
            .insert([{ emp_id, password, designation, role }])
            .select();
        
        return { data, error };
    },

    async signIn(emp_id, password, role) {
        if (!supabase) return { error: 'Supabase not configured' };
        
        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('emp_id', emp_id)
            .eq('password', password)
            .eq('role', role)
            .single();
        
        return { data, error };
    }
};
