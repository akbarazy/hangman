const Rope = (
  <div className="absolute border-5 border-slate-500 w-0 h-10 top-0 right-0"></div>
);

const Head = (
  <div className="absolute border-9 border-slate-500 w-12 h-12 top-9 -right-4 rounded-full"></div>
);

const Body = (
  <div className="absolute border-5 border-slate-500 w-0 h-20 top-20 right-0"></div>
);

const ArmLeft = (
  <div className="absolute border-5 border-slate-500 w-0 h-18 top-20 right-2 rotate-10"></div>
);

const ArmRight = (
  <div className="absolute border-5 border-slate-500 w-0 h-18 top-20 -right-2 -rotate-10"></div>
);

const LegLeft = (
  <div className="absolute border-5 border-slate-500 w-0 h-23 top-39 right-2 rotate-10"></div>
);

const LegRight = (
  <div className="absolute border-5 border-slate-500 w-0 h-23 top-39 -right-2 -rotate-10"></div>
);

export { Rope, Head, Body, ArmLeft, ArmRight, LegLeft, LegRight };
