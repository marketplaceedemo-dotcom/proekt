import { useState, useCallback } from "react";
export function useToastState() {
  const [toast, setToast] = useState({ msg:"", show:false });
  const showToast = useCallback(msg => {
    setToast({ msg, show:true });
    setTimeout(()=>setToast(t=>({...t,show:false})), 2800);
  }, []);
  return { toast, showToast };
}
