import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShoppingBag,
  Sparkles,
  BarChart3,
  PieChart,
  TrendingUp,
  PackageCheck
} from "lucide-react";

export default function Home() {
  return (
    <section className="dashboard">
      <div className="heroCard genzyHero">
        <div className="heroTextBlock">
          <p className="eyebrow">GENZYFY ADMIN</p>

          <h1>Style, stock and orders — all in one place.</h1>

          <p>
            A clean dashboard to manage products, inventory and customer orders
            with a smooth shopping experience.
          </p>

          <Link to="/products" className="primaryBtn">
            Explore Products <ArrowRight size={18} />
          </Link>
        </div>

        <div className="heroVisual genzyVisual">
          <div className="floatingPill pillOne">
            <Sparkles size={16} /> Fresh Picks
          </div>

          <div className="floatingPill pillTwo">
            <TrendingUp size={16} /> Growing
          </div>

          <div className="bagCircle threeDBag">
            <ShoppingBag size={82} />
          </div>

          <div className="orbit orbitOne"></div>
          <div className="orbit orbitTwo"></div>
        </div>
      </div>

      <div className="analyticsGrid">
        <div className="glassChart bigChart">
          <div className="chartHead">
            <div>
              <p className="eyebrow">Overview</p>
              <h3>Store Performance</h3>
            </div>
            <BarChart3 />
          </div>

          <div className="barChart">
            <span style={{ height: "45%" }}></span>
            <span style={{ height: "70%" }}></span>
            <span style={{ height: "55%" }}></span>
            <span style={{ height: "85%" }}></span>
            <span style={{ height: "65%" }}></span>
            <span style={{ height: "95%" }}></span>
          </div>
        </div>

        <div className="glassChart">
          <div className="chartHead">
            <div>
              <p className="eyebrow">Stock</p>
              <h3>Inventory Health</h3>
            </div>
            <PackageCheck />
          </div>

          <div className="donutChart">
            <span>82%</span>
          </div>
        </div>

        <div className="glassChart">
          <div className="chartHead">
            <div>
              <p className="eyebrow">Orders</p>
              <h3>Order Status</h3>
            </div>
            <PieChart />
          </div>

          <div className="miniLine">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p className="softText">Placed, shipped and delivered orders at a glance.</p>
        </div>
      </div>
    </section>
  );
}