// A single orbit symbol across the tour, the moving cover and the rotatable torus.
export function motionIcon(button) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg","svg");
  svg.setAttribute("viewBox","0 0 24 24");
  svg.setAttribute("width","21");
  svg.setAttribute("height","21");
  svg.setAttribute("aria-hidden","true");
  svg.setAttribute("fill","none");
  svg.setAttribute("stroke","currentColor");
  svg.setAttribute("stroke-width","1.8");
  svg.setAttribute("stroke-linecap","round");
  svg.setAttribute("stroke-linejoin","round");
  svg.innerHTML = '<g class="mn-play"><circle cx="4.4" cy="17.6" r="2.3"/><path d="M6.7 17.6C15 17.6 8 6 19 6m-3.2-3.3L19.2 6l-3.4 3.4"/></g><path class="mn-pause" d="M8.5 5.5v13M15.5 5.5v13" stroke-width="2.6"/>';
  button.prepend(svg);
}
