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
            <header id="header" className="outerContainerOne">
                <div>
                <h1>Tech it easy dashboard</h1>
                </div>
            </header>
            <main>
                <div id="verkoop" className="outerContainerOne">
                    <h2>Verkoopoverzicht</h2>
                </div>
            <div className="outerContainerTwo">
                <article id="sold" className="smallBox">
                <h5>Aantal verkochte producten</h5>
                    <p className="numbers">{sumSold}</p>
                </article>
                <article id="stock" className="smallBox">
                    <h5>Aantal ingekochten producten</h5>
                    <p className="numbers">{sumStock}</p>
                </article>
                <article id="forSale" className="smallBox">
                   <h5>Aantal te verkopen producten</h5>
                    <p className="numbers">{sumStock-sumSold}</p>
                </article>
            </div>
                <div className="outerContainerTwo">
                <h3>Best verkochte tv</h3>
                </div>
                <div id="tvInfoFull" className="outerContainerTwo">
                    <img src={television} alt="Televisie scherm"/>
                    <article id="tvInformation" className="smallBox">
                    <p> {tvInformation}</p>
                    <p> {priceTv}</p>
                    <p> {screensizes(bestSellingTv.availableSizes)}</p>
                    <p> <img className="check" src={check}/> wifi <img className="minus" src={minus}/> speech <img className="check" src={check}/> hdr <img className="check" src={check}/> bluetooth <img className="minus" src={minus}/> ambilight
                    </p>
                    </article>
                </div>
                <div className="outerContainerTwo">
                   <button type="button" onClick={mostSold}>Meest verkocht eerst</button>
                    <button type="button" onClick={cheapest}>Goedkoopste eerst</button>
                    <button type="button" onClick={sport}>Meest geschikt voor sport eerst</button>
                </div>
            </main>
            <footer>

            </footer>
        </>
    )
}
export default App
