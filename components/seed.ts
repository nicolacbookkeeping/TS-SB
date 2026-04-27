export const SEED_USERS = [
  { id:"u1",  name:"Alex Morgan",  role:"master", email:"alex@firm.co",   color:"#2d6a4f", initials:"AM" },
  { id:"u2",  name:"Jamie Lee",    role:"staff",  email:"jamie@firm.co",  color:"#1e40af", initials:"JL" },
  { id:"u3",  name:"Sam Patel",    role:"staff",  email:"sam@firm.co",    color:"#9d174d", initials:"SP" },
  { id:"u4",  name:"Chris Wren",   role:"staff",  email:"chris@firm.co",  color:"#7c3aed", initials:"CW" },
  { id:"u5",  name:"Dana Blake",   role:"staff",  email:"dana@firm.co",   color:"#0f766e", initials:"DB" },
  { id:"u6",  name:"Riley Kim",    role:"staff",  email:"riley@firm.co",  color:"#b45309", initials:"RK" },
  { id:"u7",  name:"Jordan Fox",   role:"staff",  email:"jordan@firm.co", color:"#1d4ed8", initials:"JF" },
  { id:"u8",  name:"Taylor Shaw",  role:"staff",  email:"taylor@firm.co", color:"#be185d", initials:"TS" },
  { id:"u9",  name:"Morgan Hill",  role:"staff",  email:"morgan@firm.co", color:"#c0392b", initials:"MH" },
  { id:"u10", name:"Casey Reed",   role:"staff",  email:"casey@firm.co",  color:"#475569", initials:"CR" },
];

export const SEED_CLIENTS = [
  { id:"c1", name:"Acme Corp",    billingType:"hourly",  hourlyRate:150, monthlyFee:0,    active:true },
  { id:"c2", name:"Bright Media", billingType:"monthly", hourlyRate:0,   monthlyFee:2500, active:true },
  { id:"c3", name:"Delta Retail", billingType:"hourly",  hourlyRate:120, monthlyFee:0,    active:true },
  { id:"c4", name:"Echo Finance", billingType:"monthly", hourlyRate:0,   monthlyFee:4000, active:true },
  { id:"c5", name:"Foxtrot Law",  billingType:"hourly",  hourlyRate:200, monthlyFee:0,    active:true },
  { id:"c6", name:"Gamma Tech",   billingType:"monthly", hourlyRate:0,   monthlyFee:3200, active:true },
];

export const SEED_SUBS = [
  { id:"s1", name:"ProDesign Ltd",  costPerHour:45, active:true },
  { id:"s2", name:"Dev Solutions",  costPerHour:65, active:true },
  { id:"s3", name:"Write Right Co", costPerHour:35, active:true },
];

export const SEED_TARGETS = {
  u1: {mon:8,tue:8,wed:8,thu:8,fri:7,sat:0,sun:0},
  u2: {mon:8,tue:8,wed:8,thu:8,fri:8,sat:0,sun:0},
  u3: {mon:8,tue:8,wed:8,thu:8,fri:8,sat:0,sun:0},
  u4: {mon:7,tue:7,wed:7,thu:7,fri:7,sat:0,sun:0},
  u5: {mon:8,tue:8,wed:8,thu:8,fri:8,sat:0,sun:0},
  u6: {mon:8,tue:8,wed:8,thu:8,fri:8,sat:0,sun:0},
  u7: {mon:8,tue:8,wed:8,thu:8,fri:8,sat:0,sun:0},
  u8: {mon:8,tue:8,wed:8,thu:8,fri:8,sat:0,sun:0},
  u9: {mon:8,tue:8,wed:8,thu:8,fri:8,sat:0,sun:0},
  u10:{mon:8,tue:8,wed:8,thu:8,fri:8,sat:0,sun:0},
};
