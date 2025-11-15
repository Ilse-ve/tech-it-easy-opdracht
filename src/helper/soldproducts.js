import {inventory} from "../constants/inventory.js";

let sumSold = 0
for (let i = 0; i < inventory.length; i++) {
    sumSold += inventory[i].sold
}
export default sumSold

