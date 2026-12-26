const n=t=>t.status==="CANCELLED"?t.quantity:t.cancelledQuantity??0,s=t=>Math.round(((t.unitPrice??0)+(t.modifierTotal??0))*n(t)),u=t=>t.reduce((a,o)=>a+s(o),0);export{s as a,n as b,u as o};
