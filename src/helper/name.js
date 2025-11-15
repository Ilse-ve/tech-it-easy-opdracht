import {bestSellingTv} from "../constants/inventory.js";

function tvInformation(brand, type, name) {
    return (brand + ' ' + type + ' - ' + name)
}

export default tvInformation(bestSellingTv.brand, bestSellingTv.type, bestSellingTv.name)
