import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiBootstrap,
  SiCplusplus,
  SiArduino,
  SiEspressif,
  SiHivemq,
  SiGit,
  SiGithub,
  SiVite,
  SiFirebase,
  SiAutocad,
} from "react-icons/si";

const icons = {
  html: SiHtml5,
  css: SiCss,
  js: SiJavascript,
  react: SiReact,
  bootstrap: SiBootstrap,
  cpp: SiCplusplus,
  arduino: SiArduino,
  esp32: SiEspressif,
  mqtt: SiHivemq,
  git: SiGit,
  github: SiGithub,
  vite: SiVite,
  firebase: SiFirebase,
  autocad: SiAutocad,
};

const images = {
  onshape: "/assets/logo-onshape.png",
  fritzing: "/assets/logo-fritzing.png",
};

/**
 * Brand mark for a technology. Vector marks follow the text colour, so they
 * stay on-palette. The two image logos are greyscale until selected.
 */
export default function TechLogo({ id, size = 22 }) {
  const Icon = icons[id];
  if (Icon) return <Icon className="tech-logo" size={size} aria-hidden="true" />;
  if (images[id]) {
    return (
      <img
        className="tech-logo tech-logo-img"
        src={images[id]}
        alt=""
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
      />
    );
  }
  // Cirkit Designer has no brand mark in the icon set, so it gets a monogram.
  return (
    <span className="tech-logo tech-monogram" style={{ width: size, height: size }} aria-hidden="true">
      Ci
    </span>
  );
}
