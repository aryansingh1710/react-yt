// element.addEventListener(event, function);
// | Event         | Description                   |
// | ------------- | ----------------------------- |
// | `"click"`     | When a user clicks an element |
// | `"dblclick"`  | Double-click                  |
// | `"mouseover"` | Mouse moves over an element   |
// | `"mouseout"`  | Mouse moves away              |
// | `"keydown"`   | Key pressed down              |
// | `"keyup"`     | Key released                  |
// | `"submit"`    | Form submission               |
// | `"input"`     | Input field changes           |
// | `"change"`    | Dropdown or input change      |
const ele=document.getElementById("first");
ele.addEventListener("click",()=>{
    ele.textContent="1 gonna devour them"
})
ele.addEventListener("click",()=>{
    ele.style.cssText="color:red; font-size:20px"
})