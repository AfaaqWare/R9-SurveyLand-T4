import { ElementType } from "react";

export interface AboutStatCardProps {
  value: string;
  label: string;
  className?: string;
}
export interface UserJourneyType {
  id:number;
  title:string;
  description:string;
  icon:ElementType;
}