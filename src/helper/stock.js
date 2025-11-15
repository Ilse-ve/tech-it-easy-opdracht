import {inventory} from "../constants/inventory.js";

let sumStock = 0
for (let i = 0; i < inventory.length; i++) {
    sumStock += inventory[i].originalStock
}
export default sumStock
