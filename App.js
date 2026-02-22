/***
 * <div id ="parent">
 *
 *      <div id ="child">
 *          <h1>I'm a h1 Tag</h1>
 *      </div>
 * </div>
 *
 * */
/// For a single child it does not require List or Array

const parent = React.createElement(
  "div",
  { id: "parent" },
  React.createElement(
    "div",
    { id: "child" },
    React.createElement("h1", {}, "I'm an h1 tag!"),
  ),
);
/***
 * <div id ="parent">
 *
 *      <div id ="child">
 *          <h1>I'm a h1 Tag</h1>
 *          <h2>I'm a h2 Tag</h2>
 *      </div>
 *
 *      <div id ="child2">
 *          <h1>I'm a h1 Tag</h1>
 *          <h2>I'm a h2 Tag</h2>
 *       </div>
 *
 * </div>
 *
 */
  // For more than 1 children it require List or Array
  
//  const parent = React.createElement("div",{id:"parent"},[
//     React.createElement("div", {id:"child"},[
//         React.createElement("h1",{},"I'm a h1 tag"),
//         React.createElement("h2",{},"I'm a h2 tag"),
//     ]),
//      React.createElement("div", {id:"child2"},[
//         React.createElement("h1",{},"I'm a h1 tag"),
//         React.createElement("h2",{},"I'm a h2 tag"),
//     ])
//  ])



console.log(parent); // it will gives an Object
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent); // so when we render parent , if there is anything inside div id="root" it will be replaced by parent.
