import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import adminAuth from "@/lib/adminAuth";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const AdminLogin = () => {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [firstTime, setFirstTime] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const set = await adminAuth.isPasswordSet();
      setFirstTime(set);
      const logged = await adminAuth.isLoggedIn();
      if (logged) navigate('/admin');
    })();
  }, []);

  const submit = async (e?: any) => {
    e?.preventDefault();
    setLoading(true);
    setError(null);
    const ok = await adminAuth.login(password);
    setLoading(false);
    if (!ok) {
      setError(firstTime ? "Failed to set password" : "Invalid password");
      return;
    }
    navigate('/admin');
  };

  return (
    <div className="container mx-auto p-8 max-w-xl">
      <h1 className="text-2xl font-bold mb-4">Admin Login</h1>
      <p className="mb-4 text-sm text-muted-foreground">{firstTime? 'No admin password set. Enter a new password to initialize admin access.' : 'Enter admin password to continue.'}</p>
      <form onSubmit={submit} className="space-y-4">
        <Input type="password" placeholder="Admin password" value={password} onChange={(e:any)=>setPassword(e.target.value)} />
        {error && <div className="text-destructive">{error}</div>}
        <div className="flex gap-2">
          <Button type="submit" disabled={loading}>{loading ? 'Working...' : (firstTime ? 'Set Password' : 'Login')}</Button>
          <Button variant="outline" onClick={()=>navigate('/')}>Cancel</Button>
        </div>
      </form>
    </div>
  );
};

export default AdminLogin;
