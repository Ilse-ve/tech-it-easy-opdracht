import './App.css';
import sumSold from './helper/soldproducts.js'
import sumStock from "./helper/stock.js";
import tvInformation from './helper/name.js'
import priceTv from './helper/price.js'
import screensizes from "./helper/screens.js";
import {bestSellingTv} from "./constants/inventory.js";
import television from './assets/screen.jpeg'
import check from './assets/check.png'
import minus from './assets/minus.png'

function App() {
    function mostSold(e) {
        console.log("Meest verkochte eerst.")
    }
    function cheapest(e) {
        console.log("Goedkoopste eerst.")
    }
    function sport(e) {
        console.log("Meest geschikt voor sport eerst.")
    }
    return (
        <>
            <header className="boxOne">
                <div>
                <h1>Tech it easy dashboard</h1>
                    <p>Verkoopoverzicht</p>
                </div>
            </header>
            <main>
            <div className="boxTwo">
                <article className="smallBoxOne">
                <p>Er zijn {sumSold} producten verkocht</p>
                </article>
                <article className="smallBoxTwo">
                    <p>Er zijn {sumStock} producten ingekocht</p>
                </article>
                <article className="smallBoxThree">
                   <p>Er zijn {sumStock-sumSold} verkoopbare producten </p>
                </article>
            </div>
                <div>
                    <h3>Best verkochte tv</h3>
                    <img src={television} alt="Televisie scherm"/>
                    <p> {tvInformation}</p>
                    <p> {priceTv}</p>
                    <p> {screensizes(bestSellingTv.availableSizes)}</p>
                    <p> <img className="check" src={check}/> wifi <img className="minus" src={minus}/> speech <img className="check" src={check}/> hdr <img className="check" src={check}/> bluetooth <img className="minus" src={minus}/> ambilight
                    </p>
                </div>
                <div>
                   <button type="button" onClick={mostSold}>Meest verkocht eerst</button>
                    <button type="button" onClick={cheapest}>Goedkoopste eerst</button>
                    <button type="button" onClick={sport}>Meest geschikt voor sport eerst</button>
                </div>
            </main>

        </>
    )
}
export default App
