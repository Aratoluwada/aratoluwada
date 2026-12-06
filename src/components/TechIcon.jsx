import { SiReact, SiJavascript, SiHtml5, SiBootstrap, SiGit, SiGithub, SiVite, SiFirebase, SiCplusplus, SiArduino, SiEspressif, SiHivemq } from "react-icons/si";
import { FaCss3Alt } from "react-icons/fa";

const map = {
  react: SiReact, js: SiJavascript, html: SiHtml5, css: FaCss3Alt, bootstrap: SiBootstrap, git: SiGit,
  github: SiGithub, vite: SiVite, firebase: SiFirebase, cpp: SiCplusplus, arduino: SiArduino, esp32: SiEspressif, mqtt: SiHivemq,
};

/** Brand mark for a technology. Decorative: the name is always shown next to it. */
export default function TechIcon({ id, label }) {
  const Icon = map[id];
  if (Icon) return <Icon className="ticon" aria-hidden="true" />;
  return <span className="ticon ticon-mono" aria-hidden="true">{(label || id).slice(0, 2)}</span>;
}
