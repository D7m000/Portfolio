import { useContext } from "react";
import { LangContext } from "../context/langContextObject";

export const useLang = () => useContext(LangContext);
