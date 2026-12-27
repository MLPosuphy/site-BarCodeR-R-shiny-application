// Line icons of the website, drawn on a 24 x 24 grid in the colour of the text.
const paths = {
  sliders: "M4 7h9M17 7h3M4 17h3M11 17h9M13 7a2 2 0 1 0 4 0a2 2 0 1 0-4 0M7 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0",
  chart: "M4 4v16h16M8.5 16v-4M13 16V8M17.5 16v-6",
  cursor: "M5 4l5.5 15 2.3-6.2L19 10.5z",
  history: "M4 12a8 8 0 1 0 2.6-5.9M4 4v4h4M12 8v4.5l3 1.8",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5",
  folder: "M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  expand: "M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7",
  table: "M4 5h16v14H4zM4 10h16M10 10v9",
  check: "M5 12.5l4.5 4.5L19 7.5",
  screen: "M3 5h18v11H3zM8.5 20h7M12 16v4",
  book: "M5 4h14v16H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h12",
  play: "M8 5l11 7-11 7z",
  download: "M12 4v11M7.5 11L12 15.5 16.5 11M5 20h14",
  archive: "M4 9h16v11H4zM4 9l2-5h12l2 5M12 9v6M9.5 13l2.5 2.5 2.5-2.5",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  arrow: "M5 12h14M13 6l6 6-6 6",
};
export type IconName = keyof typeof paths;

export function Icon({ name }: { name: IconName }) {
  return <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]} /></svg>;
}
