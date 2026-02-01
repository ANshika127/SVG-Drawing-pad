let canvas_area;
const canvas = document.getElementById("canvas");
let isDrawing = false;

function getMousePosition(svg, event) {
  const rect = svg.getBoundingClientRect();
  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top
  };
}

canvas.addEventListener("mousedown", (e) => {
  isDrawing = true;

  canvas_area = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "polyline"
  );

  canvas_area.setAttribute("points", "");
  canvas_area.setAttribute("stroke-linecap", "round");
  canvas_area.setAttribute("stroke-linejoin", "round");

  canvas.appendChild(canvas_area);
});

canvas.addEventListener("mousemove", (e) => {
  if (!isDrawing) return;

  const { x, y } = getMousePosition(canvas, e);
  let points = canvas_area.getAttribute("points");
  canvas_area.setAttribute("points", points + `${x},${y} `);
});

canvas.addEventListener("mouseup", () => {
  isDrawing = false;
  canvas_area = null;
});

canvas.addEventListener("mouseleave", () => {
  isDrawing = false;
  canvas_area = null;
});

document.getElementById("clear").addEventListener("click", () => {
  canvas.innerHTML = "";
});
