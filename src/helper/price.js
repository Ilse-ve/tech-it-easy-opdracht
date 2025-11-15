import {bestSellingTv} from "../constants/inventory.js";

function priceTv(price) {
    return ('€' + price + ',-')
}
export default priceTv(bestSellingTv.price)
