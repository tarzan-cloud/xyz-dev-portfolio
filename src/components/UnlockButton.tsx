import { Button } from "@/components/ui/button";
import UnlockModal from "@/components/UnlockModal";
import { useState } from "react";

type Props = {
  onAuthorized?: () => void;
  permission?: "view" | "download" | "edit";
};

const UnlockButton = ({ onAuthorized, permission = "view" }: Props) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button size="sm" variant="outline" onClick={() => setOpen(true)}>
        Unlock
      </Button>
      <UnlockModal open={open} onOpenChange={setOpen} permission={permission} onAuthorized={onAuthorized} />
    </>
  );
};

export default UnlockButton;
