import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import secureContent from "@/lib/secureContent";
import { useState } from "react";

type Props = {
  open: boolean;
  onOpenChange: (val: boolean) => void;
  permission?: "view" | "download" | "edit";
  onAuthorized?: () => void;
};

const UnlockModal = ({ open, onOpenChange, permission = "view", onAuthorized }: Props) => {
  const [key, setKey] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!key) return setError("Please enter the access key");
    const ok = await secureContent.validateKey(key, permission as any);
    if (!ok) {
      setError("Invalid key or insufficient permissions");
      return;
    }
    secureContent.setActiveKey(key);
    window.dispatchEvent(new Event('secureAuthChanged'));
    onAuthorized?.();
    onOpenChange(false);
    setKey("");
    setError(null);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Unlock protected content</DialogTitle>
          <DialogDescription>Enter an access key with the required permission to view this content.</DialogDescription>
        </DialogHeader>
        <div className="mt-4">
          <Input placeholder="Access key" value={key} onChange={(e:any) => setKey(e.target.value)} />
          {error && <div className="text-sm text-destructive mt-2">{error}</div>}
        </div>
        <DialogFooter>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button onClick={handleSubmit}>Unlock</Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default UnlockModal;
