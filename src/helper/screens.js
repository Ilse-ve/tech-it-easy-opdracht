import {bestSellingTv} from "../constants/inventory.js";

function screensizes(sizes) {
    let output = ' '

    for (let i = 0; i < sizes.length; i++) {
        const sizeInch = sizes[i]
        const sizeCm = Math.round(sizes[i] * 2.54)

        output = output +`${sizeInch} inch (${sizeCm} cm) `

        if (i < sizes.lenght - 1) {
            output = `${output} | `
        }
    }
    return output
}
export default screensizes