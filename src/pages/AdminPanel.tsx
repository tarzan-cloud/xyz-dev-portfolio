import { useEffect, useState } from "react";
import secureContent, { createKey, listKeys, revokeKey, setSection, getSection } from "@/lib/secureContent";
import { useNavigate } from "react-router-dom";
import adminAuth from "@/lib/adminAuth";

const AdminPanel = () => {
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const ok = await adminAuth.isLoggedIn();
      if (!ok) navigate('/admin-login');
    })();
  }, []);
  const sections = ["contact", "heroContacts", "experiences", "education"];
  const [active, setActive] = useState<string>(sections[0]);
  const [payload, setPayload] = useState<string>('');
  const [keys, setKeysState] = useState<any[]>([]);
  const [newKeyName, setNewKeyName] = useState<string>("");
  const [permView, setPermView] = useState(true);
  const [permEdit, setPermEdit] = useState(true);
  const [permDownload, setPermDownload] = useState(false);
  const [lastCreated, setLastCreated] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const sec = await getSection(active);
      setPayload(JSON.stringify(sec, null, 2));
    })();
  }, [active]);

  useEffect(() => {
    (async () => {
      const ks = await listKeys();
      setKeysState(ks || []);
    })();
  }, []);

  const save = async () => {
    try {
      const parsed = JSON.parse(payload);
      const ok = await setSection(active, parsed);
      if (ok) {
        alert("Saved successfully");
        window.dispatchEvent(new Event("secureAuthChanged"));
      } else {
        alert("Failed to save");
      }
    } catch (e) {
      alert("Invalid JSON: " + e);
    }
  };

  const handleCreateKey = async () => {
    try {
      const k = await createKey({ view: permView, edit: permEdit, download: permDownload }, newKeyName || undefined);
      const ks = await listKeys();
      setKeysState(ks || []);
      setLastCreated(k.key);
    } catch (e:any) {
      alert('Failed to create key: ' + e?.message);
    }
  };

  const handleRevoke = async (k: string) => {
    if (!confirm("Revoke this key?")) return;
    const ok = await revokeKey(k);
    if (ok) {
      const ks = await listKeys();
      setKeysState(ks || []);
    } else {
      alert('Failed to revoke');
    }
  };

  return (
    <div className="container mx-auto p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Admin Panel</h1>
        <div className="flex items-center gap-3">
          <button onClick={() => { adminAuth.logout(); navigate('/admin-login'); }} className="px-3 py-2 border rounded">Logout</button>
        </div>
      </div>

      <div className="mb-8 flex gap-4">
        {sections.map(s => (
          <button key={s} onClick={() => setActive(s)} className={`px-4 py-2 rounded ${active===s? 'bg-accent text-accent-foreground':'bg-muted-foreground/5'}`}>
            {s}
          </button>
        ))}
      </div>

      <div className="mb-6">
        <h2 className="font-semibold mb-2">Edit `{active}` (JSON)</h2>
        <textarea className="w-full h-56 p-3 border rounded" value={payload} onChange={(e) => setPayload(e.target.value)} />
        <div className="mt-3">
          <button onClick={save} className="px-4 py-2 bg-primary text-white rounded">Save</button>
          <button onClick={() => { setPayload(JSON.stringify(getSection(active), null, 2)); }} className="ml-3 px-3 py-2 border rounded">Reset</button>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="font-semibold mb-2">Access Keys</h2>
        <div className="mb-3">Create a new key (store the token shown once):</div>
        <div className="flex gap-2 items-center mb-2">
          <input placeholder="name" className="border p-2 rounded" value={newKeyName} onChange={(e)=>setNewKeyName(e.target.value)} />
          <label><input type="checkbox" checked={permView} onChange={(e)=>setPermView(e.target.checked)} /> view</label>
          <label><input type="checkbox" checked={permEdit} onChange={(e)=>setPermEdit(e.target.checked)} /> edit</label>
          <label><input type="checkbox" checked={permDownload} onChange={(e)=>setPermDownload(e.target.checked)} /> download</label>
          <button onClick={handleCreateKey} className="ml-2 px-3 py-2 bg-accent text-white rounded">Create</button>
        </div>
        {lastCreated && <div className="mb-2">Last created key (copy now): <code className="ml-2 p-1 bg-muted-foreground/5">{lastCreated}</code></div>}

        <div className="mt-4">
          <h3 className="font-medium mb-2">Existing Keys</h3>
          <table className="w-full table-auto border-collapse">
            <thead>
              <tr className="text-left">
                <th>Key</th><th>Name</th><th>Perms</th><th>Created</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {keys.map((k:any)=> (
                <tr key={k.key} className="border-t">
                  <td className="py-2"><code className="text-sm">{k.key}</code></td>
                  <td>{k.name}</td>
                  <td>{Object.entries(k.permissions).filter(([,v])=>v).map(([p])=>p).join(", ")}</td>
                  <td>{new Date(k.createdAt).toLocaleString()}</td>
                  <td><button onClick={()=>handleRevoke(k.key)} className="text-destructive">Revoke</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h2 className="font-semibold mb-2">Notes</h2>
        <ul className="list-disc pl-6">
          <li>Keys are stored in browser localStorage for this demo — secure storage required for production.</li>
          <li>Use the generated key on the public page unlock prompts to view protected content.</li>
        </ul>
      </div>

      <div className="mt-8 border-t pt-6">
        <h2 className="text-xl font-semibold mb-4">Change Admin Password</h2>
        <ChangePassword />
      </div>
    </div>
  );
};

export default AdminPanel;

const ChangePassword = () => {
  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setError(null);
    setSuccess(null);
    if (newPwd.length < 8) return setError("New password must be at least 8 characters");
    if (newPwd !== confirmPwd) return setError("New password and confirmation do not match");
    setBusy(true);
    const isSet = await adminAuth.isPasswordSet();
    let ok = false;
    if (isSet) {
      ok = await adminAuth.changePassword(currentPwd, newPwd);
      if (!ok) {
        setBusy(false);
        return setError("Current password is incorrect");
      }
    } else {
      ok = await adminAuth.changePassword(null, newPwd);
      if (!ok) {
        setBusy(false);
        return setError("Failed to set password");
      }
    }
    setBusy(false);
    setSuccess("Password changed successfully");
    setCurrentPwd(""); setNewPwd(""); setConfirmPwd("");
  };

  return (
    <div className="max-w-md">
      <div className="space-y-3">
        <input type="password" placeholder="Current password" value={currentPwd} onChange={(e)=>setCurrentPwd(e.target.value)} className="w-full border p-2 rounded" />
        <input type="password" placeholder="New password" value={newPwd} onChange={(e)=>setNewPwd(e.target.value)} className="w-full border p-2 rounded" />
        <input type="password" placeholder="Confirm new password" value={confirmPwd} onChange={(e)=>setConfirmPwd(e.target.value)} className="w-full border p-2 rounded" />
        {error && <div className="text-destructive">{error}</div>}
        {success && <div className="text-success">{success}</div>}
        <div className="flex gap-2">
          <button onClick={submit} disabled={busy} className="px-4 py-2 bg-primary text-white rounded">{busy? 'Working...' : 'Change Password'}</button>
        </div>
      </div>
    </div>
  );
};
