import {
  Rope,
  Head,
  Body,
  ArmLeft,
  ArmRight,
  LegLeft,
  LegRight,
} from "../assets/drawingParts";

const drawingParts = [
  Rope,
  Head,
  Body,
  ArmLeft, 
  ArmRight,
  LegLeft, 
  LegRight,
];

type DrawingProps = {
  incorrectNumber: number;
};

export default function Drawing({ incorrectNumber }: DrawingProps) {
  return (
    <div className="relative w-fit mx-auto mr-12">
      {drawingParts.slice(0, incorrectNumber)}
      <div className="border-5 border-slate-500 w-18 ml-7"></div>
      <div className="border-5 border-slate-500 w-0 h-64 ml-7"></div>
      <div className="border-5 border-slate-500 w-16"></div>
    </div>
  );
}
