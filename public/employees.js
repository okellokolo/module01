"use strict";

var sally = "Sally Smith";
var mark = "Mark Martin";
var holly = "Holly Unlikely";
var amol = "Amol Shookup";
var element = React.createElement(
  "ul",
  { style: { color: "blue", fontSize: "24px" } },
  React.createElement(
    "li",
    null,
    sally
  ),
  React.createElement(
    "li",
    null,
    mark
  ),
  React.createElement(
    "li",
    null,
    holly
  ),
  React.createElement(
    "li",
    null,
    amol.toUpperCase()
  )
);
ReactDOM.render(element, document.getElementById("content"));