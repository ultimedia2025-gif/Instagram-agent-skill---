// Offline classifier only; never a security enforcement boundary.
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
export function preflight(r, now=Date.now()){
 const actions=["draft","read","publish","schedule","reply","dm","generate","moderate"];
 const deny=(reason)=>({status:"blocked",reason,executes:false});
 const review=(reason)=>({status:"review-required",reason,executes:false});
 if(!r||typeof r!=="object"||Array.isArray(r)||!actions.includes(r.action))return deny("invalid-action");
 if(!["tenant","account"].every(k=>typeof r[k]==="string"&&r[k].trim().length>0))return deny("missing-scope");
 if(r.action==="draft")return {status:"draft",executes:false};
 if(r.action==="read")return r.provider_verified===true&&r.eligibility_verified===true?{status:"read-plan",executes:false}:review("verify-read-permission");
 if(r.suppressed!==false)return deny("suppression-unknown-or-active");
 if(r.action==="dm"&&r.inbound_verified!==true)return deny("no-verified-inbound");
 if(r.marketing!==false&&r.marketing!==true)return deny("marketing-classification-required");
 if(r.marketing===true&&r.marketing_basis_verified!==true)return deny("marketing-basis-missing");
 if(!["provider_verified","eligibility_verified","rights_verified","claims_verified","duplicate_checked","budget_verified"].every(k=>r[k]===true))return review("verify-prerequisites");
 if(!Number.isSafeInteger(r.cost_minor)||!Number.isSafeInteger(r.budget_minor)||r.cost_minor<0||r.budget_minor<0||r.cost_minor>r.budget_minor||!/^[A-Z]{3}$/.test(r.currency||""))return deny("invalid-or-exceeded-budget");
 if(typeof r.target!=="string"||!r.target.trim()||typeof r.payload_hash!=="string"||!/^[a-f0-9]{64}$/.test(r.payload_hash))return review("bind-exact-payload");
 if(typeof r.approval_id!=="string"||!r.approval_id.trim()||!Number.isFinite(Date.parse(r.approval_expires_at))||Date.parse(r.approval_expires_at)<=now)return review("approval-missing-or-expired");
 if(r.approved_payload_hash!==r.payload_hash||r.approved_tenant!==r.tenant||r.approved_account!==r.account||r.approved_target!==r.target||r.approved_action!==r.action)return deny("approval-binding-mismatch");
 return {status:"adapter-review",reason:"independent-authenticated-verification-required",executes:false};
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
 try{const request=JSON.parse(readFileSync(process.argv[2]||0,'utf8'));const result=preflight(request);console.log(JSON.stringify(result));if(result.status==='blocked')process.exitCode=2;}catch{console.error('Invalid JSON input');process.exitCode=2;}
}
