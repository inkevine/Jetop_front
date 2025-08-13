import Image from "next/image";
import { Header } from "./components/Header";
import { Stats } from "./components/Stats";
import { Perfomance } from "./components/Perfomance";
import { Form } from "./components/Form";
import Graphs from "./components/Graphs";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4">
      <Header/>
      <Stats/>
      <Perfomance/>
      <Graphs/>
      <Form/>
    </div>
  );
}
