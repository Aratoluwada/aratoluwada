// The two signal paths drawn in the hero and inside project rows.
// Each stage only states what is known about the project.

export const flows = {
  telemetry: {
    id: "telemetry",
    label: "Telemetry",
    projectId: "gridwatch",
    projectName: "Gridwatch",
    caption: "Readings travel from the solar setup to a browser.",
    done: "Delivered to the dashboard.",
    stages: [
      {
        name: "Solar system",
        kind: "Physical",
        tech: [],
        text: "The real-world side. Gridwatch is built to monitor a solar setup.",
      },
      {
        name: "ESP32",
        kind: "Firmware",
        tech: ["ESP32", "C++"],
        text: "The controller. C++ on an ESP32 collects the readings and sends them out.",
      },
      {
        name: "MQTT broker",
        kind: "Network",
        tech: ["HiveMQ"],
        text: "Telemetry travels over MQTT through a HiveMQ broker.",
      },
      {
        name: "Web dashboard",
        kind: "Interface",
        tech: ["HTML", "CSS", "JavaScript"],
        text: "A browser dashboard turns the telemetry into something you can read.",
      },
    ],
  },
  command: {
    id: "command",
    label: "Command",
    projectId: "dispenser",
    projectName: "Beverage Dispenser",
    caption: "A request travels from a phone to the hardware.",
    done: "The dispenser has received the request.",
    stages: [
      {
        name: "Control page",
        kind: "Interface",
        tech: ["HTML", "CSS", "JavaScript"],
        text: "A web page on a phone or another device sends the request.",
      },
      {
        name: "ESP32",
        kind: "Firmware",
        tech: ["ESP32", "C++"],
        text: "The ESP32 joins the control page to the hardware.",
      },
      {
        name: "Arduino UNO",
        kind: "Firmware",
        tech: ["Arduino", "C++"],
        text: "The Arduino UNO works with the ESP32 to run the dispenser.",
      },
      {
        name: "Dispenser",
        kind: "Physical",
        tech: [],
        text: "A prototype that can serve different drinks.",
      },
    ],
  },
};

export const flowList = [flows.telemetry, flows.command];
